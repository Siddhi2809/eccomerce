"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext" // Point to your active context
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
  // Destructure based on the context we built together
  const { cartItems, addToCart, removeFromCart, updateQuantity, cartTotal } = useCart()

  const subtotal = cartTotal
  const shipping = subtotal > 0 ? (subtotal > 500 ? 0 : 20) : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-16">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 text-center py-16">
          <h1 className="font-serif text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Start shopping to add items to your cart</p>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/shop">
              Continue Shopping <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-16">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold mb-12">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
          {/* ... inside your cart items list ... */}
{cartItems.map((item) => {
  const product = item.productId;

  // ✅ ADD THIS GUARD: If the product was deleted from DB, don't crash
  if (!product) {
    return null; 
  }

  return (
    <div
      key={product._id}
      className="flex gap-6 bg-card rounded-2xl p-6 shadow-md items-center"
    >
      <div className="relative w-24 h-24 rounded-lg overflow-hidden border">
      <Image
        // 🚨 Use item.productId.image and prefix with your backend URL
        src={
          item.productId?.image 
            ? `http://localhost:5000${item.productId.image}` 
            : "/placeholder.svg"
        }
        alt={item.productId?.name || "Product"}
        fill
        className="object-cover"
      />
    </div>

      <div className="flex-1 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="font-serif text-xl font-semibold">${product.price}</p>
          </div>
          {/* ... rest of your item UI ... */}
        </div>
      </div>
    </div>
  );
})}
          </div>

          {/* Checkout Summary */}
          <div>
            <div className="bg-card rounded-2xl p-8 shadow-lg sticky top-32 border border-white/20">
              <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Button asChild className="w-full rounded-full py-6 text-lg shadow-lg hover:scale-[1.02] transition-transform">
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>

              <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-widest">
                Secure Checkout Powered by Stripe
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}