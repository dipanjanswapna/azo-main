"use client";

import { useParams } from "next/navigation";
import { ProductEditForm } from "@/components/product/product-edit-form";

export default function OutletProductEditPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  if (!id) return null;
  return <ProductEditForm productId={id} mode="outlet" />;
}

