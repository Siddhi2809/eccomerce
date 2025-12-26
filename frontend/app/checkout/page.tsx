"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/context/CartContext"
import { CreditCard, Truck, CheckCircle } from "lucide-react"

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const router = useRouter()
  const [orderComplete, setOrderComplete] = useState(false)
  const [loading, setLoading] = useState(false)

  const subtotal = cartTotal
  const shipping = subtotal > 500 ? 0 : 20
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !orderComplete) {
      router.push("/cart")
    }
  }, [cartItems, orderComplete, router])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    // Using FormData is much safer than manual index selection
    const formData = new FormData(e.currentTarget)
    
    const orderData = {
      userEmail: formData.get("email"),
      items: cartItems.map((item) => ({
        product: item.productId._id, // References the Product ID
        quantity: item.quantity,
        price: item.productId.price,
      })),
      shippingAddress: {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        address: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        zip: formData.get("zip"),
        country: formData.get("country"),
      },
      totalAmount: total,
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(orderData),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.message || "Order placement failed")
      }

      setOrderComplete(true)
      // Clear cart and redirect after success
      setTimeout(() => {
        clearCart()
        router.push("/")
      }, 3000)
    } catch (error: any) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0 && !orderComplete) return null

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center px-6">
          <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6 animate-bounce" />
          <h1 className="font-serif text-4xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground mb-4">
            Thank you for your purchase. We are processing your order.
          </p>
          <p className="text-sm text-muted-foreground italic">Redirecting to homepage...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-16 bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-serif text-5xl font-bold mb-12">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form Fields */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card rounded-2xl p-8 shadow-md border">
                <div className="flex items-center gap-3 mb-6">
                  <Truck className="w-6 h-6 text-primary" />
                  <h2 className="font-serif text-2xl font-bold">Shipping Information</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input name="firstName" id="firstName" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input name="lastName" id="lastName" required className="mt-2" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="email">Email for Confirmation</Label>
                    <Input name="email" id="email" type="email" required className="mt-2" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input name="address" id="address" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input name="city" id="city" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="state">State / Province</Label>
                    <Input name="state" id="state" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP / Postal Code</Label>
                    <Input name="zip" id="zip" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input name="country" id="country" defaultValue="India" required className="mt-2" />
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-md border">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-primary" />
                  <h2 className="font-serif text-2xl font-bold">Payment (Simulation)</h2>
                </div>
                <div className="space-y-6 opacity-80">
                  <Input placeholder="Cardholder Name" disabled />
                  <Input placeholder="Card Number" disabled />
                  <div className="grid grid-cols-2 gap-6">
                    <Input placeholder="MM/YY" disabled />
                    <Input placeholder="CVV" disabled />
                  </div>
                  <p className="text-xs text-muted-foreground italic">Note: Payment is simulated for this demo.</p>
                </div>
              </div>
            </div>

            {/* Sidebar Summary */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-8 shadow-lg sticky top-32 border">
                <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.productId?._id} className="flex gap-4">
                      <div className="relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border">
                        <Image
                          src={item.productId?.image ? `http://localhost:5000${item.productId.image}` : "/placeholder.svg"}
                          alt={item.productId?.name || "Product"}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium line-clamp-1">{item.productId?.name}</h4>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold mt-1">₹{(item.productId?.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (8%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4 flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={loading}
                  className="w-full rounded-full mt-6 py-6 text-lg"
                >
                  {loading ? "Processing..." : "Place Order"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}