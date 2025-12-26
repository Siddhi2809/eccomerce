"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit3, Trash2, Package } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const API_URL = "http://localhost:5000/api";

export default function AdminProductsPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fix: Call the ADMIN endpoint with the TOKEN
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Admin fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProducts();
  }, [token]);

  // ✅ Fix: Correct DELETE URL
  const deleteProduct = async (id: string) => {
    if (!confirm("Delete this luxury item?")) return;

    try {
      const res = await fetch(`${API_URL}/admin/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
        toast({ title: "Removed", description: "Item deleted successfully." });
      } else {
        toast({ title: "Error", description: "Forbidden or not found.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Network error.", variant: "destructive" });
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Inventory...</div>;

  return (
    <div className="min-h-screen pt-24 bg-gray-50/50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="font-serif text-4xl font-bold">Manage Collection</h1>
          <Link href="/admin/products/new">
            <Button className="bg-black text-white rounded-full"><Plus className="mr-2 h-4 w-4" /> Add Item</Button>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-sm uppercase text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4 text-center">Category</th>
                <th className="px-6 py-4 text-center">Price</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-14 bg-gray-100 rounded-md overflow-hidden">
                        <Image 
                          src={p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`} 
                          alt={p.name} fill className="object-cover" unoptimized 
                        />
                      </div>
                      <span className="font-semibold text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Badge className="capitalize">{p.category}</Badge>
                  </td>
                  <td className="px-6 py-4 text-center font-medium">₹{p.price}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/products/${p._id}/edit`}><Button variant="ghost"><Edit3 className="w-4 h-4" /></Button></Link>
                      <Button variant="ghost" className="text-red-600" onClick={() => deleteProduct(p._id)}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}