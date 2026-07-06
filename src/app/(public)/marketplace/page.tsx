import { db } from "@/lib/db";
import MarketplaceClient from "./MarketplaceClient";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MarketplacePage({ searchParams }: PageProps) {
  // Resolve searchParams asynchronously (Next.js 15 App Router requirement)
  const resolvedSearchParams = await searchParams;
  const search = typeof resolvedSearchParams.search === "string" ? resolvedSearchParams.search : "";

  // Fetch categories
  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
  });

  // Fetch products with their relationships
  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      farmer: {
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      },
      reviews: true,
    },
  });

  return (
    <MarketplaceClient
      initialProducts={products}
      categories={categories}
      initialSearch={search}
    />
  );
}
