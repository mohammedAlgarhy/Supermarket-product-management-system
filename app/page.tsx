"use client";

import { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import ProductForm from "@/components/ProductForm";
import ProductTable from "@/components/ProductTable";

interface Product {
  name: string;
  price: number;
  taxes: number;
  ads: number;
  discount: number;
  total: number;
  category: string;
  description: string;
  count: number;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useLocalStorage<Product[]>("supermarketProducts", []);
  const [updateMode, setUpdateMode] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const addProduct = (newProduct: Product) => {
    setProducts([...products, newProduct]);
  };

  const updateProduct = (index: number, updatedProduct: Product) => {
    const newProducts = [...products];
    newProducts[index] = updatedProduct;
    setProducts(newProducts);
    setUpdateMode(false);
    setEditIndex(-1);
  };

  const deleteProduct = (index: number) => {
    if (confirm(`⚠️ هل أنت متأكد من حذف المنتج "${products[index].name}"؟`)) {
      const newProducts = products.filter((_, i) => i !== index);
      setProducts(newProducts);
      if (updateMode && editIndex === index) {
        setUpdateMode(false);
        setEditIndex(-1);
      }
    }
  };

  const deleteAllProducts = () => {
    if (products.length === 0) {
      alert("📭 لا توجد منتجات لحذفها");
      return;
    }
    if (confirm("🚨 تحذير: هل أنت متأكد من حذف جميع المنتجات بشكل نهائي؟")) {
      setProducts([]);
      setUpdateMode(false);
      setEditIndex(-1);
    }
  };

  const startEdit = (index: number) => {
    setUpdateMode(true);
    setEditIndex(index);
  };

  const cancelEdit = () => {
    setUpdateMode(false);
    setEditIndex(-1);
  };

  return (
    <main className="container mx-auto p-4 max-w-6xl">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-blue-600 text-white p-4">
          <h1 className="text-2xl font-bold">🏪 نظام إدارة منتجات السوبر ماركت</h1>
        </div>
        <div className="p-6">
          <ProductForm
            onSubmit={updateMode ? (product) => updateProduct(editIndex, product) : addProduct}
            onCancel={cancelEdit}
            updateMode={updateMode}
            editProduct={updateMode && editIndex >= 0 ? products[editIndex] : null}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mt-6">
        <div className="bg-blue-600 text-white p-4">
          <h2 className="text-xl font-bold">📋 قائمة المنتجات</h2>
        </div>
        <div className="p-0">
          <ProductTable
            products={products}
            onDelete={deleteProduct}
            onEdit={startEdit}
            onDeleteAll={deleteAllProducts}
          />
        </div>
      </div>
    </main>
  );
}
