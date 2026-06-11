import { PrismaClient, Role, VerificationStatus, OrderStatus, PaymentStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seeding...");

  // 1. Clean existing database records (order matters due to foreign key constraints)
  await prisma.activityHistory.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.message.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.verificationRequest.deleteMany();
  await prisma.company.deleteMany();
  await prisma.farmer.deleteMany();
  await prisma.user.deleteMany();

  console.log("Database cleared.");

  // 2. Hash default passwords
  const defaultPasswordHash = await bcrypt.hash("password123", 10);

  // 3. Create Users
  const farmerUser = await prisma.user.create({
    data: {
      email: "farmer@agribridge.com",
      name: "John Doe",
      password: defaultPasswordHash,
      role: Role.FARMER,
      emailVerified: new Date(),
    },
  });

  const buyerUser1 = await prisma.user.create({
    data: {
      email: "buyer@agribridge.com",
      name: "Alice Smith",
      password: defaultPasswordHash,
      role: Role.COMPANY_BUYER,
      emailVerified: new Date(),
    },
  });

  const buyerUser2 = await prisma.user.create({
    data: {
      email: "unverified_buyer@agribridge.com",
      name: "Bob Jones",
      password: defaultPasswordHash,
      role: Role.COMPANY_BUYER,
      emailVerified: new Date(),
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: "admin@agribridge.com",
      name: "Super Admin",
      password: defaultPasswordHash,
      role: Role.ADMIN,
      emailVerified: new Date(),
    },
  });

  console.log("Users created.");

  // 4. Create Profiles
  const farmerProfile = await prisma.farmer.create({
    data: {
      userId: farmerUser.id,
      farmName: "Harvest Gold Estates",
      farmLocation: "Fresno, California, USA",
      farmSize: 150.0,
      farmDescription: "Premium organic grains and fresh seasonal vegetables exporter.",
      farmImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=600",
    },
  });

  const verifiedCompany = await prisma.company.create({
    data: {
      userId: buyerUser1.id,
      companyName: "Apex Agro Logistics",
      registrationNumber: "CORP-998822",
      gstNumber: "GST-22AAAAA0000A1Z1",
      importExportLicense: "IE-LIC-776655",
      documentUrl: "https://example.com/docs/verification_package.pdf",
      isVerified: true,
      verificationStatus: VerificationStatus.APPROVED,
    },
  });

  const unverifiedCompany = await prisma.company.create({
    data: {
      userId: buyerUser2.id,
      companyName: "InterContinental Grains",
      registrationNumber: "CORP-443311",
      gstNumber: "GST-11BBBBB1111B1Z2",
      importExportLicense: "IE-LIC-332211",
      documentUrl: "https://example.com/docs/pending_docs.pdf",
      isVerified: false,
      verificationStatus: VerificationStatus.PENDING,
    },
  });

  console.log("Profiles created.");

  // 5. Create Verification Requests
  await prisma.verificationRequest.create({
    data: {
      companyId: verifiedCompany.id,
      status: VerificationStatus.APPROVED,
      gstDocUrl: "https://example.com/docs/gst.pdf",
      regDocUrl: "https://example.com/docs/reg.pdf",
      ieDocUrl: "https://example.com/docs/ie.pdf",
      additionalDocUrl: "https://example.com/docs/add.pdf",
      adminFeedback: "All documents match official records. Approved.",
    },
  });

  await prisma.verificationRequest.create({
    data: {
      companyId: unverifiedCompany.id,
      status: VerificationStatus.PENDING,
      gstDocUrl: "https://example.com/docs/gst_pending.pdf",
      regDocUrl: "https://example.com/docs/reg_pending.pdf",
      ieDocUrl: "https://example.com/docs/ie_pending.pdf",
    },
  });

  console.log("Verification Requests created.");

  // 6. Create Categories
  const catGrains = await prisma.category.create({
    data: { name: "Grains", description: "Wheat, Rice, Barley, Oats, Corn" },
  });
  const catVeg = await prisma.category.create({
    data: { name: "Vegetables", description: "Potatoes, Tomatoes, Onions, Carrots" },
  });
  const catFruits = await prisma.category.create({
    data: { name: "Fruits", description: "Apples, Bananas, Berries, Grapes" },
  });
  const catSpices = await prisma.category.create({
    data: { name: "Spices", description: "Cardamom, Pepper, Turmeric, Clove" },
  });
  const catPulses = await prisma.category.create({
    data: { name: "Pulses & Legumes", description: "Lentils, Chickpeas, Beans" },
  });

  console.log("Categories created.");

  // 7. Create Products
  const pWheat = await prisma.product.create({
    data: {
      farmerId: farmerProfile.id,
      categoryId: catGrains.id,
      name: "Organic Golden Durum Wheat",
      description: "High-gluten organic durum wheat grains ideal for premium pasta and flour milling.",
      price: 280.0,
      quantity: 50.0,
      unit: "tons",
      imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600",
    },
  });

  const pTomato = await prisma.product.create({
    data: {
      farmerId: farmerProfile.id,
      categoryId: catVeg.id,
      name: "Fresh Red Roma Tomatoes",
      description: "Vine-ripened Roma tomatoes, firm texture, packed in standard 25kg crates.",
      price: 15.0,
      quantity: 1200.0,
      unit: "crates",
      imageUrl: "https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=600",
    },
  });

  const pCardamom = await prisma.product.create({
    data: {
      farmerId: farmerProfile.id,
      categoryId: catSpices.id,
      name: "Green Cardamom Pods (Bold 8mm)",
      description: "Extra bold green cardamom pods, direct from high-altitude farm estates, intense aroma.",
      price: 1800.0,
      quantity: 500.0,
      unit: "kg",
      imageUrl: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?q=80&w=600",
    },
  });

  const pApples = await prisma.product.create({
    data: {
      farmerId: farmerProfile.id,
      categoryId: catFruits.id,
      name: "Gala Apples (Export Grade)",
      description: "Fresh crispy Gala apples, sweet taste, hand-picked, washed and sorted.",
      price: 45.0,
      quantity: 400.0,
      unit: "boxes",
      imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=600",
    },
  });

  console.log("Products created.");

  // 8. Create Orders & Payments (representing sales data for charts)
  // Let's create orders spread across the last few months for rich analytics.
  const months = [5, 4, 3, 2, 1, 0]; // months ago
  const dateFromMonthsAgo = (m: number) => {
    const d = new Date();
    d.setMonth(d.getMonth() - m);
    return d;
  };

  // Order 1: Completed, 4 months ago
  const order1 = await prisma.order.create({
    data: {
      buyerId: verifiedCompany.id,
      farmerId: farmerProfile.id,
      status: OrderStatus.DELIVERED,
      totalAmount: 14000.0,
      createdAt: dateFromMonthsAgo(4),
    },
  });
  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productId: pWheat.id,
      quantity: 50, // 50 tons * 280 = 14000
      price: 280.0,
    },
  });
  await prisma.payment.create({
    data: {
      orderId: order1.id,
      amount: 14000.0,
      status: PaymentStatus.COMPLETED,
      paymentMethod: "Bank Transfer",
      transactionId: "TXN-BANK-112233",
      createdAt: dateFromMonthsAgo(4),
    },
  });

  // Order 2: Completed, 3 months ago
  const order2 = await prisma.order.create({
    data: {
      buyerId: verifiedCompany.id,
      farmerId: farmerProfile.id,
      status: OrderStatus.DELIVERED,
      totalAmount: 18000.0,
      createdAt: dateFromMonthsAgo(3),
    },
  });
  await prisma.orderItem.create({
    data: {
      orderId: order2.id,
      productId: pTomato.id,
      quantity: 1200, // 1200 crates * 15 = 18000
      price: 15.0,
    },
  });
  await prisma.payment.create({
    data: {
      orderId: order2.id,
      amount: 18000.0,
      status: PaymentStatus.COMPLETED,
      paymentMethod: "Letter of Credit",
      transactionId: "TXN-LC-445566",
      createdAt: dateFromMonthsAgo(3),
    },
  });

  // Order 3: Completed, 1 month ago
  const order3 = await prisma.order.create({
    data: {
      buyerId: verifiedCompany.id,
      farmerId: farmerProfile.id,
      status: OrderStatus.ACCEPTED,
      totalAmount: 90000.0, // 50kg * 1800 = 90000
      createdAt: dateFromMonthsAgo(1),
    },
  });
  await prisma.orderItem.create({
    data: {
      orderId: order3.id,
      productId: pCardamom.id,
      quantity: 50,
      price: 1800.0,
    },
  });
  await prisma.payment.create({
    data: {
      orderId: order3.id,
      amount: 90000.0,
      status: PaymentStatus.PENDING,
      paymentMethod: "Bank Transfer",
      transactionId: "TXN-BANK-778899",
      createdAt: dateFromMonthsAgo(1),
    },
  });

  // Order 4: Completed, current month
  const order4 = await prisma.order.create({
    data: {
      buyerId: verifiedCompany.id,
      farmerId: farmerProfile.id,
      status: OrderStatus.DELIVERED,
      totalAmount: 18000.0, // 400 boxes * 45 = 18000
      createdAt: dateFromMonthsAgo(0),
    },
  });
  await prisma.orderItem.create({
    data: {
      orderId: order4.id,
      productId: pApples.id,
      quantity: 400,
      price: 45.0,
    },
  });
  await prisma.payment.create({
    data: {
      orderId: order4.id,
      amount: 18000.0,
      status: PaymentStatus.COMPLETED,
      paymentMethod: "Card Payment",
      transactionId: "TXN-CARD-990011",
      createdAt: dateFromMonthsAgo(0),
    },
  });

  console.log("Orders, OrderItems and Payments created.");

  // 9. Reviews
  await prisma.review.create({
    data: {
      productId: pWheat.id,
      buyerId: buyerUser1.id,
      rating: 5,
      comment: "Outstanding grain quality. Moist-free and very clean. Handled shipment professionally.",
    },
  });

  // 10. Messages
  await prisma.message.create({
    data: {
      senderId: buyerUser1.id,
      receiverId: farmerUser.id,
      content: "Hello! We are looking to procure 100 tons of Golden Durum Wheat. Can you support this volume?",
      createdAt: dateFromMonthsAgo(1),
    },
  });
  await prisma.message.create({
    data: {
      senderId: farmerUser.id,
      receiverId: buyerUser1.id,
      content: "Yes, we can absolutely support that. Let's arrange a call to discuss shipment details.",
      createdAt: dateFromMonthsAgo(1),
      isRead: true,
    },
  });

  // 11. Wishlists
  await prisma.wishlist.create({
    data: {
      userId: buyerUser1.id,
      productId: pTomato.id,
    },
  });

  // 12. Notifications
  await prisma.notification.create({
    data: {
      userId: farmerUser.id,
      title: "New Bulk Order Received",
      message: "Apex Agro Logistics has placed an order for Green Cardamom. Please review and accept.",
      type: "ORDER_UPDATE",
    },
  });
  await prisma.notification.create({
    data: {
      userId: buyerUser1.id,
      title: "Organization Verified",
      message: "Congratulations! Your organization verification request has been approved by AgriBridge admins.",
      type: "VERIFICATION",
    },
  });

  // 13. Audit logs & Activity
  await prisma.auditLog.create({
    data: {
      userId: adminUser.id,
      action: "VERIFY_COMPANY",
      ipAddress: "192.168.1.1",
      details: `Approved company ${verifiedCompany.companyName} verification request.`,
    },
  });

  await prisma.activityHistory.create({
    data: {
      userId: farmerUser.id,
      description: "Added a new product listing: Organic Golden Durum Wheat.",
    },
  });

  console.log("Database seeding finished successfully!");
}

main()
  .catch((e) => {
    console.error("Error during database seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
