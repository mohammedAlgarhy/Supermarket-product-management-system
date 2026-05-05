"use client";

import React, { useState, useEffect } from "react";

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

interface ProductFormProps {
  onSubmit: (product: Product) => void;
  onCancel: () => void;
  updateMode: boolean;
  editProduct: Product | null;
}

export default function ProductForm({ onSubmit, onCancel, updateMode, editProduct }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    taxes: "",
    ads: "",
    discount: "",
    category: "",
    description: "",
    count: "1",
  });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (updateMode && editProduct) {
      setFormData({
        name: editProduct.name,
        price: editProduct.price.toString(),
        taxes: editProduct.taxes.toString(),
        ads: editProduct.ads.toString(),
        discount: editProduct.discount.toString(),
        category: editProduct.category,
        description: editProduct.description,
        count: editProduct.count.toString(),
      });
    } else {
      resetForm();
    }
  }, [updateMode, editProduct]);

  useEffect(() => {
    calculateTotal();
  }, [formData.price, formData.taxes, formData.ads, formData.discount]);

  const calculateTotal = () => {
    const price = parseFloat(formData.price) || 0;
    const taxes = parseFloat(formData.taxes) || 0;
    const ads = parseFloat(formData.ads) || 0;
    const discount = parseFloat(formData.discount) || 0;
    let result = price + taxes + ads - discount;
    if (result < 0) result = 0;
    setTotal(result);
    return result;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      taxes: "",
      ads: "",
      discount: "",
      category: "",
      description: "",
      count: "1",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("⚠️ الرجاء إدخال اسم المنتج");
      return;
    }
    if (!formData.price || parseFloat(formData.price) < 0) {
      alert("⚠️ الرجاء إدخال سعر صحيح للمنتج");
      return;
    }

    const newProduct: Product = {
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      taxes: parseFloat(formData.taxes) || 0,
      ads: parseFloat(formData.ads) || 0,
      discount: parseFloat(formData.discount) || 0,
      total: total,
      category: formData.category.trim(),
      description: formData.description.trim(),
      count: Math.max(1, parseInt(formData.count) || 1),
    };

    onSubmit(newProduct);
    resetForm();
    alert(updateMode ? "✅ تم تحديث المنتج بنجاح" : "✅ تم إضافة المنتج بنجاح");
  };

  const handleCancel = () => {
    resetForm();
    if (updateMode) onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <input type="text" id="name" value={formData.name} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder=" " required />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">📦 اسم المنتج <span className="text-red-500">*</span></label>
      </div>
      <div className="relative">
        <input type="number" id="price" value={formData.price} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " step="0.01" min="0" required />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">💰 السعر <span className="text-red-500">*</span></label>
      </div>
      <div className="relative">
        <input type="number" id="taxes" value={formData.taxes} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " step="0.01" min="0" />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">🧾 الضريبة</label>
      </div>
      <div className="relative">
        <input type="number" id="ads" value={formData.ads} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " step="0.01" min="0" />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">📢 تكاليف الإعلان</label>
      </div>
      <div className="relative">
        <input type="number" id="discount" value={formData.discount} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " step="0.01" min="0" />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">🏷️ الخصم</label>
      </div>
      <button type="button" className={`w-full py-3 font-bold rounded-lg text-white ${total > 0 ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}>💰 الإجمالي: {total.toFixed(2)}</button>
      <div className="relative">
        <input type="text" id="category" value={formData.category} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">📂 التصنيف</label>
      </div>
      <div className="relative">
        <input type="text" id="description" value={formData.description} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">📝 الوصف</label>
      </div>
      <div className="relative">
        <input type="number" id="count" value={formData.count} onChange={handleChange} className="peer w-full p-4 pt-6 border rounded-lg" placeholder=" " min="1" />
        <label className="absolute right-3 top-3 text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all">🔢 العدد</label>
      </div>
      <div className="flex gap-2">
        <button type="submit" className={`flex-1 py-2 rounded-lg text-white ${updateMode ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"}`}>{updateMode ? "✏️ تحديث المنتج" : "➕ إضافة منتج"}</button>
        <button type="button" onClick={handleCancel} className="flex-1 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">🗑️ إلغاء / مسح</button>
      </div>
    </form>
  );
}
