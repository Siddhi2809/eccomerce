import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const featuredProducts = [
  {
    id: "1",
    name: "Silk Evening Dress",
    price: 890,
    image: "/placeholder-sm1di.png",
    category: "Women",
  },
  {
    id: "2",
    name: "Cashmere Blazer",
    price: 1250,
    image: "/luxury-cashmere-blazer.jpg",
    category: "Men",
  },
  {
    id: "3",
    name: "Leather Handbag",
    price: 680,
    image: "/premium-leather-handbag.jpg",
    category: "Accessories",
  },
  {
    id: "4",
    name: "Wool Trench Coat",
    price: 1480,
    image: "/wool-trench-coat-elegant.jpg",
    category: "Women",
  },
]

const categories = [
  {
    name: "Men",
    image: "/luxury-mens-fashion-minimalist.jpg",
    href: "/shop?category=men",
  },
  {
    name: "Women",
    image: "/elegant-womens-fashion-minimalist.jpg",
    href: "/shop?category=women",
  },
  {
    name: "Accessories",
    image: "/luxury-fashion-accessories.jpg",
    href: "/shop?category=accessories",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-fashion-minimalist-beige-aesthetic.jpg"
            alt="Hero background"
            fill
            className="object-cover opacity-60"
            priority
          />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-foreground mb-6 text-balance animate-fade-in-up">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-2xl mx-auto text-balance animate-fade-in-up [animation-delay:200ms]">
            Discover our curated collection of premium fashion designed for those who appreciate refined luxury
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up [animation-delay:400ms]">
            <Button asChild size="lg" className="rounded-full text-base px-8 py-6">
              <Link href="/shop">
                Explore Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full text-base px-8 py-6 backdrop-blur-sm bg-white/50"
            >
              <Link href="/shop?category=new">New Arrivals</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16 text-balance">Shop by Category</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative overflow-hidden rounded-3xl aspect-[3/4] shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="font-serif text-3xl font-bold text-white mb-2">{category.name}</h3>
                  <span className="text-white/90 group-hover:text-white inline-flex items-center gap-2 transition-colors">
                    Shop Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">Featured Collection</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Handpicked pieces that define contemporary luxury
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-card shadow-md group-hover:shadow-xl transition-all duration-500">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                  <h3 className="font-medium text-lg group-hover:text-accent transition-colors">{product.name}</h3>
                  <p className="font-serif text-xl font-semibold">${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 bg-transparent">
              <Link href="/shop">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/luxury-fashion-store-interior-beige.jpg" alt="Sale background" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto text-white">
          <p className="text-sm uppercase tracking-widest mb-4 text-white/90">Limited Time Offer</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">Spring Collection Sale</h2>
          <p className="text-xl mb-8 text-white/90 text-balance">Up to 40% off on selected items</p>
          <Button asChild size="lg" className="rounded-full px-8 bg-white text-foreground hover:bg-white/90">
            <Link href="/shop?category=sale">
              Shop Sale
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sophia Chen",
                role: "Fashion Designer",
                content:
                  "The quality and attention to detail in every piece is exceptional. LUXE has become my go-to for premium fashion.",
              },
              {
                name: "Marcus Anderson",
                role: "Creative Director",
                content:
                  "Impeccable service and timeless designs. Each purchase feels like an investment in quality and style.",
              },
              {
                name: "Isabella Rose",
                role: "Entrepreneur",
                content:
                  "LUXE understands elegance. Their collection perfectly balances modern trends with classic sophistication.",
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-card rounded-2xl p-8 shadow-md">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">LUXE</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                Curating timeless elegance for the modern individual since 2020.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/shop?category=men"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Men
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=women"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Women
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=accessories"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Accessories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=sale"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Sale
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Care</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    Shipping Info
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    Size Guide
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-primary-foreground/70 text-sm mb-4">Subscribe for exclusive offers and updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <Button size="sm" variant="secondary" className="rounded-full">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; 2025 LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
