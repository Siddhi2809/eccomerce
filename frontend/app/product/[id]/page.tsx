"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Star, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProductById } from "@/lib/api";
import { toast } from "sonner";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      getProductById(id as string).then(setProduct);
    }
  }, [id]);

  if (!product) {
    return <div className="pt-40 text-center">Loading...</div>;
  }

 const handleAddToCart = () => {
  // 1. Log this to your browser console to verify the ID exists!
  console.log("Adding to cart. ID:", product?._id, "Qty:", quantity);

 if (!product || !product._id) {
    toast.error("Product data not loaded yet.");
    return;
  }

  // 2. Pass them as an object to match our CartContext
  addToCart(product._id.toString(), quantity);
};

  return (
    <div className="min-h-screen pt-32 pb-16">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
          <Image
            src={
              product.image && product.image.trim() !== ""
                ? `http://localhost:5000${product.image}`
                : "/placeholder.svg"
            }
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h1 className="font-serif text-4xl font-bold">{product.name}</h1>

          <div className="flex items-center gap-2">
            <Star className="fill-accent text-accent w-5 h-5" />
            <span>4.8</span>
          </div>

          <p className="font-serif text-3xl font-semibold">
            ${product.price}
          </p>

          <p className="text-muted-foreground">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <Button
              size="icon"
              variant="outline"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Minus />
            </Button>

            <span className="text-lg">{quantity}</span>

            <Button
              size="icon"
              variant="outline"
              onClick={() => setQuantity((q) => q + 1)}
            >
              <Plus />
            </Button>
          </div>

          {/* Add to Cart */}
          <Button
            size="lg"
            className="w-full rounded-full"
            onClick={handleAddToCart}
          >
            Add to Cart — ${product.price * quantity}
          </Button>
        </div>
      </div>
    </div>
  );
}
