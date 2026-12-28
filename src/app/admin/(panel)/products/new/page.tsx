import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Add product" };

export default function NewProductPage() {
  return (
    <>
      <AdminHeader title="Add a new product" subtitle="Fill in the details — it goes live on the website as soon as you save." />
      <ProductForm />
    </>
  );
}
