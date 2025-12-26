"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, Save, Loader2, Upload } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";

const API_URL = "http://localhost:5000/api";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "men",
    description: "",
    image: "", // This stores the existing image path from DB
    countInStock: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");

        const data = await res.json();
        setForm({
          name: data.name || "",
          price: data.price?.toString() || "",
          category: data.category || "men",
          description: data.description || "",
          image: data.image || "",
          countInStock: data.countInStock?.toString() || "0",
        });
        // Set initial preview to existing image
        if (data.image) setPreview(`http://localhost:5000${data.image}`);
      } catch (err) {
        toast({ title: "Error", description: "Product not found", variant: "destructive" });
        router.push("/admin/products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file)); // Show new image preview immediately
    }
  };

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);

    // 🚨 USE FORMDATA INSTEAD OF JSON
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("description", form.description);
    formData.append("countInStock", form.countInStock);
    
    // Only append image if a new file was picked
    if (selectedFile) {
      formData.append("image", selectedFile);
    }

    try {
      const res = await fetch(`${API_URL}/admin/products/${id}`, {
        method: "PUT",
        headers: {
          // 🚨 IMPORTANT: Do NOT set 'Content-Type': 'multipart/form-data' manually. 
          // The browser will set it automatically with the correct "boundary".
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error("Update failed");

      toast({ title: "Success", description: "Product updated successfully" });
      router.push("/admin/products");
    } catch (err) {
      toast({ title: "Error", description: "Failed to update product", variant: "destructive" });
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50/50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6 p-0 flex gap-2 text-muted-foreground">
          <ChevronLeft className="w-4 h-4" /> Back
        </Button>

        <div className="bg-white rounded-2xl shadow border p-8 md:p-12">
          <h1 className="text-3xl font-bold mb-8">Edit Product</h1>

          <form onSubmit={submitHandler} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <Label>Product Name</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <Label>Price (₹)</Label>
                  <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div>
                  <Label>Category</Label>
                  <select className="w-full h-10 rounded-md border px-3 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="kids">Kids</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <Label>Stock Quantity</Label>
                  <Input type="number" value={form.countInStock} onChange={(e) => setForm({ ...form, countInStock: e.target.value })} />
                </div>
              </div>

              <div className="space-y-6">
                {/* 🖼️ IMAGE UPLOAD SECTION */}
                <div>
                  <Label>Product Image</Label>
                  <div className="mt-2 flex flex-col items-center gap-4 p-4 border-2 border-dashed rounded-xl bg-gray-50">
                    {preview ? (
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden border">
                        <Image src={preview} alt="Preview" fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-full aspect-square flex items-center justify-center bg-gray-200 rounded-lg">
                        <Upload className="text-gray-400" />
                      </div>
                    )}
                    <Input type="file" accept="image/*" onChange={handleFileChange} className="cursor-pointer" />
                    <p className="text-xs text-muted-foreground">Leave empty to keep existing image</p>
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea className="w-full min-h-[120px] rounded-md border px-3 py-2 text-sm" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t flex gap-4">
              <Button type="submit" disabled={updating} className="flex-1 bg-black text-white h-12 rounded-full">
                {updating ? <Loader2 className="animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Update Product
              </Button>
              <Button type="button" variant="outline" onClick={() => router.push("/admin/products")} className="h-12 px-8 rounded-full">
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}