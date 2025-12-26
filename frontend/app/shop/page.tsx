"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { useSearchParams } from "next/navigation";

const API_URL = "http://localhost:5000/api";

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Build the URL based on whether a category filter is active
        const url = category 
          ? `${API_URL}/products?category=${encodeURIComponent(category)}`
          : `${API_URL}/products`;

        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]); // Re-runs every time the category in URL changes

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-5xl font-bold text-center mb-4 capitalize">
            {category ? `${category} Collection` : "Shop Collection"}
          </h1>
          <p className="text-center text-muted-foreground mb-16">
            Luxury pieces curated for your style.
          </p>

          {loading ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No products found in this category.</p>
              <Link href="/shop" className="text-black underline mt-4 inline-block">View All Products</Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <Link key={product._id} href={`/product/${product._id}`} className="group">
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-card shadow-md">
                    <Image
                      src={product.image ? `http://localhost:5000${product.image}` : "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <p className="text-muted-foreground capitalize text-sm">{product.category}</p>
                    <p className="font-bold">₹{product.price.toLocaleString("en-IN")}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}