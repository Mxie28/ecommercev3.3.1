"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Diamond,
  Truck,
  Shield,
  Star,
  ShoppingCart,
  Globe,
  UserCheck,
  Tag,
} from "lucide-react";

export default function HomePage() {
  // Default dark mode = true
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <div className="bg-background text-foreground transition-colors">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-surface shadow-md">
        <h1 className="text-2xl font-bold text-primary">Opulence Ecommerce</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded bg-primary text-white hover:bg-secondary transition-colors font-semibold"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
          <a
            href="#shop"
            className="px-4 py-2 rounded bg-secondary text-black hover:bg-primary transition-colors font-semibold"
          >
            Shop Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-24 py-24 bg-gradient-to-r from-primary/70 to-secondary/50 text-white">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl font-extrabold">
            Luxury Ecommerce Experience
          </h2>
          <p className="text-lg text-white/90">
            {`Discover premium products from China & Dar stores, available for both wholesale and retail buyers.`}
          </p>
          <a
            href="#shop"
            className="inline-block px-6 py-3 rounded bg-secondary text-black font-bold hover:bg-primary transition-colors"
          >
            Start Shopping
          </a>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <Image
            src="/hero-image.png"
            alt="Luxury Products"
            width={600}
            height={400}
            className="rounded-xl shadow-xl"
            priority
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="shop" className="px-6 md:px-24 py-20">
        <h3 className="text-3xl font-bold text-center text-primary mb-12">
          Our Stores & Services
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card border-l-4 border-primary hover:shadow-xl transition-shadow p-6">
            <Diamond className="text-4xl text-secondary mb-4 mx-auto" />
            <h4 className="text-2xl font-bold mb-2 text-center">China Store</h4>
            <p className="text-foreground/80 text-center">
              Wholesale-focused products at competitive prices. Perfect for bulk buyers.
            </p>
          </div>
          <div className="card border-l-4 border-secondary hover:shadow-xl transition-shadow p-6">
            <ShoppingCart className="text-4xl text-primary mb-4 mx-auto" />
            <h4 className="text-2xl font-bold mb-2 text-center">Dar Store</h4>
            <p className="text-foreground/80 text-center">
              Wholesale & retail prices available. Shop locally with fast delivery.
            </p>
          </div>
          <div className="card border-l-4 border-primary hover:shadow-xl transition-shadow p-6">
            <Globe className="text-4xl text-secondary mb-4 mx-auto" />
            <h4 className="text-2xl font-bold mb-2 text-center">Global Shipping</h4>
            <p className="text-foreground/80 text-center">
              We deliver worldwide with tracking and secure packaging.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="px-6 md:px-24 py-20 bg-surface">
        <h3 className="text-3xl font-bold text-center text-primary mb-12">
          Why Choose Opulence Ecommerce?
        </h3>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <Diamond className="mx-auto text-4xl text-secondary" />
            <h5 className="mt-2 font-semibold text-foreground">Premium Products</h5>
          </div>
          <div>
            <Truck className="mx-auto text-4xl text-primary" />
            <h5 className="mt-2 font-semibold text-foreground">Fast Shipping</h5>
          </div>
          <div>
            <Shield className="mx-auto text-4xl text-secondary" />
            <h5 className="mt-2 font-semibold text-foreground">Secure Payments</h5>
          </div>
          <div>
            <Star className="mx-auto text-4xl text-primary" />
            <h5 className="mt-2 font-semibold text-foreground">Trusted Vendors</h5>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 md:px-24 py-20">
        <h3 className="text-3xl font-bold text-center text-primary mb-12">
          What Our Buyers Say
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-6 text-center hover:shadow-xl transition-shadow">
            <UserCheck className="mx-auto text-4xl text-secondary mb-4" />
            <p className="text-foreground/80">
              {`"Fantastic experience! The wholesale China store saved my business a lot."`}
            </p>
            <h5 className="mt-4 font-semibold text-foreground">John D.</h5>
          </div>
          <div className="card p-6 text-center hover:shadow-xl transition-shadow">
            <Tag className="mx-auto text-4xl text-primary mb-4" />
            <p className="text-foreground/80">
              {`"Dar store retail options are very convenient and prices are fair."`}
            </p>
            <h5 className="mt-4 font-semibold text-foreground">Mary K.</h5>
          </div>
          <div className="card p-6 text-center hover:shadow-xl transition-shadow">
            <Globe className="mx-auto text-4xl text-secondary mb-4" />
            <p className="text-foreground/80">
              {`"Global shipping works flawlessly, and the packaging is secure."`}
            </p>
            <h5 className="mt-4 font-semibold text-foreground">Ahmed R.</h5>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface px-6 md:px-24 py-10 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-foreground/70">
            &copy; 2025 Opulence Ecommerce. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-primary hover:text-secondary transition-colors">About Us</a>
            <a href="#" className="text-primary hover:text-secondary transition-colors">Contact</a>
            <a href="#" className="text-primary hover:text-secondary transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
