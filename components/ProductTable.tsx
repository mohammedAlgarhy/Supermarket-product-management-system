"use client";

import React from "react";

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

interface ProductTableProps {
  products: Product[];
  onDelete: (index: number) => void;
  onEdit: (index: number) => void;
  onDeleteAll: () => void;
}

function escapeHtml(str: string): string {
  if (!str) return "";
  return str.replace(/[&<>]/g, (m) => {
    if (m === "&") return "&amp;";
    if (m === "<") return "&lt;";
    if (m === ">") return "&gt;";
    return m;
  });
}

export default function ProductTable({ products, onDelete, onEdit, onDeleteAll }: ProductTableProps) {
  if (products.length === 0) {
    return <div className="text-center text-gray-500 p-8">📭 لا توجد منتجات، أضف منتجاً جديداً</div>;
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">الاسم</th>
              <th className="p-3">السعر</th>
              <th className="p-3">الضريبة</th>
              <th className="p-3">الإعلانات</th>
              <th className="p-3">الخصم</th>
              <th className="p-3">الإجمالي</th>
              <th className="p-3">التصنيف</th>
              <th className="p-3">الوصف</th>
              <th className="p-3">العدد</th>
              <th className="p-3">حذف</th>
              <th className="p-3">تعديل</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="p-3 text-center">{idx + 1}</td>
                <td className="p-3 font-semibold">{escapeHtml(product.name)}</td>
                <td className="p-3">{product.price.toFixed(2)}</td>
                <td className="p-3">{product.taxes.toFixed(2)}</td>
                <td className="p-3">{product.ads.toFixed(2)}</td>
                <td className="p-3">{product.discount.toFixed(2)}</td>
                <td className="p-3 text-green-600 font-bold">{product.total.toFixed(2)}</td>
                <td className="p-3">{escapeHtml(product.category) || "-"}</td>
                <td className="p-3">{escapeHtml(product.description) || "-"}</td>
                <td className="p-3">{product.count}</td>
                <td className="p-3 text-center"><button onClick={() => onDelete(idx)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">🗑️ حذف</button></td>
                <td className="p-3 text-center"><button onClick={() => onEdit(idx)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">✏️ تعديل</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 text-left">
        <button onClick={onDeleteAll} className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800">⚠️ حذف الكل</button>
      </div>
    </>
  );
}
