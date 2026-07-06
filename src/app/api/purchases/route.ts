import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// Get Buyer Purchase History
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "COMPANY_BUYER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const purchases = await db.purchase.findMany({
      where: { buyerId: session.user.id },
      orderBy: { purchaseDate: "desc" },
      include: {
        product: {
          include: {
            farmer: {
              include: {
                user: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true, purchases });
  } catch (error: any) {
    console.error("GET /api/purchases error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch purchase history" }, { status: 500 });
  }
}

// Purchase Product
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "COMPANY_BUYER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const company = await db.company.findUnique({
      where: { userId: session.user.id },
    });

    if (!company) {
      return NextResponse.json({ error: "Buyer profile not found" }, { status: 404 });
    }

    if (!company.isVerified) {
      return NextResponse.json({ error: "Only verified companies can place orders. Please complete verification." }, { status: 403 });
    }

    const body = await req.json();
    const { productId, quantity, paymentMethod } = body;

    if (!productId || !quantity || !paymentMethod) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const qtyNumber = Number(quantity);
    if (isNaN(qtyNumber) || qtyNumber <= 0) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }

    const result = await db.$transaction(async (tx) => {
      // 1. Retrieve the product and verify stock
      const product = await tx.product.findUnique({
        where: { id: productId },
        include: { farmer: true },
      });

      if (!product) {
        throw new Error("Product not found");
      }

      if (product.quantity < qtyNumber) {
        throw new Error(`Insufficient inventory. Only ${product.quantity} ${product.unit} remaining.`);
      }

      // 2. Deduct stock
      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: {
          quantity: {
            decrement: qtyNumber,
          },
        },
      });

      const totalAmount = product.price * qtyNumber;

      // 3. Create Order
      const order = await tx.order.create({
        data: {
          buyerId: company.id,
          farmerId: product.farmerId,
          status: "PENDING",
          totalAmount,
        },
      });

      // 4. Create OrderItem
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId,
          quantity: qtyNumber,
          price: product.price,
        },
      });

      // 5. Create Payment tracker
      const payment = await tx.payment.create({
        data: {
          orderId: order.id,
          amount: totalAmount,
          status: "PENDING",
          paymentMethod,
          transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
        },
      });

      // 6. Create Purchase record
      const purchase = await tx.purchase.create({
        data: {
          buyerId: session.user.id,
          productId,
          quantityPurchased: qtyNumber,
          totalAmount,
        },
      });

      // 7. Notify farmer
      await tx.notification.create({
        data: {
          userId: product.farmer.userId,
          title: "New Bulk Order Received",
          message: `${company.companyName} has ordered ${qtyNumber} ${product.unit} of ${product.name}.`,
          type: "ORDER_UPDATE",
        },
      });

      // 8. Log activity
      await tx.activityHistory.create({
        data: {
          userId: session.user.id,
          description: `Placed an order for ${qtyNumber} ${product.unit} of ${product.name}.`,
        },
      });

      return { purchase, order, payment };
    });

    return NextResponse.json({ success: true, purchase: result.purchase });
  } catch (error: any) {
    console.error("POST /api/purchases error:", error);
    return NextResponse.json({ error: error.message || "Failed to process transaction" }, { status: 400 });
  }
}
