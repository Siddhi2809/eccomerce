"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, ChevronLeft, Loader2, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const API_URL = "http://localhost:5000/api";

export default function AddProductPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "men",
    description: "",
    countInStock: "10",
  });

  // Handle Image Selection and Preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Creates a temporary local URL for the UI
    }
  };

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("countInStock", form.countInStock);

      if (imageFile) {
        formData.append("image", imageFile);
      } else {
        toast({
          title: "Error",
          description: "Please upload a product image",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_URL}/admin/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Product creation failed");
      }

      toast({
        title: "Success",
        description: "Product created successfully!",
      });

      // Redirect to products page
      router.push("/admin/products");
    } catch (error: any) {
      console.error("Error creating product:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to create product",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen pt-24 bg-gray-50/50 pb-12">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6">
        
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="mb-6 hover:bg-transparent p-0 flex gap-2 text-muted-foreground"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Products
        </Button>

        <div className="bg-white rounded-2xl shadow-sm border p-8 md:p-12">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold">Add New Product</h1>
            <p className="text-muted-foreground">Fill in the details to list your luxury item.</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-8">
            
            {/* Image Upload Area with Preview */}
            <div className="space-y-2">
              <Label>Product Image</Label>
              {previewUrl ? (
                <div className="relative w-full h-64 rounded-xl overflow-hidden border">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => { setImageFile(null); setPreviewUrl(null); }}
                    className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    onChange={handleImageChange}
                  />
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG or WebP (Max 2MB)</p>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input 
                  id="name"
                  placeholder="e.g. Silk Evening Gown" 
                  required 
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input 
                  id="price"
                  type="number" 
                  placeholder="0.00" 
                  required 
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value.toLowerCase() })
                  }
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none transition-all"
                >
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="kids">Kids</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input 
                  id="stock"
                  type="number" 
                  placeholder="10" 
                  value={form.countInStock}
                  onChange={(e) => setForm({ ...form, countInStock: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc">Description</Label>
              <textarea
                id="desc"
                className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none transition-all"
                placeholder="Describe the material, fit, and luxury details..."
                required
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <Button 
              disabled={loading}
              className="w-full bg-black text-white h-12 rounded-full text-lg font-medium transition-all hover:scale-[1.01]"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : "Publish Product"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
