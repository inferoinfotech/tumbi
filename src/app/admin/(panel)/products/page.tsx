import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { AdminHeader, ListSkeleton } from "@/components/admin/ui";
import { listProducts } from "@/lib/db";

export const metadata: Metadata = { title: "Products" };

export default function AdminProducts() {
  return (
    <>
      <AdminHeader
        title="Products"
        subtitle="Add, edit and organise everything in your catalogue."
        action={
          <Link href="/admin/products/new" className="btn-primary">
            <Plus className="size-5" /> Add product
          </Link>
        }
      />
      <Suspense fallback={<ListSkeleton rows={6} />}>
        <Products />
      </Suspense>
    </>
  );
}

async function Products() {
  await connection();
  const products = await listProducts();
  return <ProductsTable products={products} />;
}
