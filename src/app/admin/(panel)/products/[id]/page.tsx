import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminHeader, PanelSkeleton } from "@/components/admin/ui";
import { findProduct } from "@/lib/db";

export const metadata: Metadata = { title: "Edit product" };

export default function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  return (
    <Suspense fallback={<PanelSkeleton header />}>
      <EditProduct params={params} />
    </Suspense>
  );
}

async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const product = await findProduct({ id });
  if (!product) notFound();
  return (
    <>
      <AdminHeader title={`Edit “${product.name}”`} subtitle="Changes are published to the website instantly." />
      <ProductForm key={product.updatedAt} product={product} />
    </>
  );
}
