"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Phone,
  MapPin,
  Clock,
  Fish,
  Utensils,
  Waves,
  Award,
  ChefHat,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", "about", "menu", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-20 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000" />
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/10 backdrop-blur-2xl border-b border-white/20 shadow-lg shadow-orange-500/10"
            : "bg-white/5 backdrop-blur-xl border-b border-white/10"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                <Fish className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                海鮮
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-1">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Menu", href: "/menu" },
                { name: "Contact", href: "#contact" },
              ].map((item) => (
                <Link key={item.name} href={item.href}>
                  <button
                    className={`px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:text-orange-400 ${
                      activeSection === item.name.toLowerCase()
                        ? "bg-white/10 text-orange-400 border border-white/20"
                        : "text-gray-300"
                    }`}
                  >
                    {item.name}
                  </button>
                </Link>
              ))}
            </div>
            <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 border border-white/20">
              Reserve Table
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center z-10 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg"
            alt="Japanese seafood cuisine"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          {/* Multi-layer Glass Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black" />
          <div className="absolute inset-0 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left space-y-8 animate-fade-in-up">
              {/* Glass Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-3 shadow-lg">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                <span className="text-orange-400 font-medium">
                  Fresh From the Ocean
                </span>
                <Waves className="w-4 h-4 text-orange-400" />
              </div>

              <div className="space-y-4">
                <h1 className="text-7xl md:text-9xl font-black leading-none">
                  <span className="block bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
                    海鮮
                  </span>
                  <span className="block text-6xl md:text-8xl text-gray-200 font-light mt-2 drop-shadow-lg">
                    KAISEN
                  </span>
                </h1>
                <p className="text-2xl md:text-3xl text-orange-400 font-semibold drop-shadow-lg">
                  Premium Seafood Restaurant
                </p>
              </div>

              <p className="text-lg text-gray-200 leading-relaxed max-w-xl drop-shadow-md">
                Indulge in an extraordinary culinary journey where the ocean's
                finest treasures meet traditional Japanese craftsmanship and
                modern innovation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/50 group"
                >
                  <Utensils className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Explore Menu
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/20 hover:border-white/50 font-semibold px-8 py-6 text-lg transition-all duration-300 backdrop-blur-md bg-white/5"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Reserve Now
                </Button>
              </div>
            </div>

            {/* Right: Glass Info Card */}
            <div className="relative hidden lg:block">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 shadow-2xl">
                <div className="text-center space-y-8">
                  {/* Icon */}
                  <div className="relative inline-block">
                    <div className="p-8 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                      <Fish className="w-32 h-32 text-orange-400" />
                    </div>
                    <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />
                  </div>

                  {/* Stats */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-px w-12 bg-gradient-to-r from-transparent to-orange-400/50" />
                      <Award className="w-6 h-6 text-orange-400" />
                      <div className="h-px w-12 bg-gradient-to-l from-transparent to-orange-400/50" />
                    </div>
                    <p className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                      30+ Years
                    </p>
                    <p className="text-xl text-gray-300">
                      of Culinary Excellence
                    </p>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {[
                      { icon: Star, text: "3 Michelin Stars" },
                      { icon: ChefHat, text: "Master Chefs" },
                      { icon: Sparkles, text: "Fresh Daily" },
                      { icon: Award, text: "Award Winning" },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center gap-2 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10"
                      >
                        <item.icon className="w-6 h-6 text-orange-400" />
                        <span className="text-xs text-gray-300 text-center">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex flex-col items-center space-y-2 animate-bounce">
            <span className="text-sm text-gray-300 drop-shadow-lg">
              Scroll to explore
            </span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-md bg-white/5">
              <div className="w-1 h-3 bg-orange-400 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 order-2 lg:order-1">
              {/* Glass Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full">
                <Fish className="w-4 h-4 text-orange-400" />
                <span className="text-orange-400 font-semibold text-sm">
                  Heritage & Tradition
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  Our Story
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  For over three decades, we have been dedicated to bringing the
                  authentic taste of Japanese seafood cuisine to discerning food
                  lovers. Our master chefs combine traditional techniques with
                  modern innovation to create unforgettable dining experiences.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  {
                    icon: Star,
                    label: "Excellence",
                    value: "30+ Years",
                    color: "from-orange-500 to-orange-600",
                  },
                  {
                    icon: Fish,
                    label: "Fresh Daily",
                    value: "100%",
                    color: "from-orange-400 to-orange-500",
                  },
                  {
                    icon: Utensils,
                    label: "Dishes",
                    value: "50+",
                    color: "from-orange-600 to-orange-700",
                  },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="group bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-orange-500/20"
                  >
                    <CardContent className="p-6 text-center space-y-3">
                      <div className="p-3 bg-orange-500/10 rounded-xl mx-auto w-fit group-hover:bg-orange-500/20 transition-colors">
                        <stat.icon className="w-6 h-6 text-orange-400" />
                      </div>
                      <div
                        className={`text-3xl font-bold ${stat.color} bg-clip-text text-transparent bg-gradient-to-r`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-400 font-medium">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CTA Link */}
              <Link href="/about">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50 group">
                  <span className="flex items-center gap-2">
                    Learn More
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </span>
                </Button>
              </Link>
            </div>

            {/* Right Content - Philosophy Card */}
            <div className="relative order-1 lg:order-2">
              <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-500 overflow-hidden">
                <CardContent className="p-0">
                  {/* Background */}
                  <div className="relative p-12 bg-gradient-to-br from-orange-500/10 to-transparent backdrop-blur-sm">
                    <div className="space-y-6">
                      {/* Icon */}
                      <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl w-fit border border-white/20">
                        <Sparkles className="w-8 h-8 text-orange-400" />
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl font-bold text-orange-400">
                        Our Philosophy
                      </h3>

                      {/* Quote */}
                      <div className="relative">
                        <p className="text-2xl text-gray-200 italic leading-relaxed">
                          "Simplicity is the ultimate sophistication"
                        </p>
                        <p className="text-gray-400 text-sm mt-4">
                          We believe in letting the natural flavors of our
                          premium seafood shine through minimal intervention and
                          maximum respect for the ingredients.
                        </p>
                      </div>

                      {/* Info Items */}
                      <div className="space-y-4 pt-4">
                        <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-orange-500/20 transition-colors">
                          <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-gray-400 text-sm">Open Daily</p>
                            <p className="text-white font-semibold">
                              11:00 AM - 10:00 PM
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-orange-500/20 transition-colors">
                          <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-gray-400 text-sm">Location</p>
                            <p className="text-white font-semibold">
                              123 Sakura Street, Tokyo
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-orange-500/20 transition-colors">
                          <Award className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                          <div>
                            <p className="text-gray-400 text-sm">Recognition</p>
                            <p className="text-white font-semibold">
                              3 Michelin Stars
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section id="menu" className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full mb-6">
              <Utensils className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-semibold text-sm">
                Our Specialties
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-4">
              Signature Dishes
            </h2>
            <p className="text-gray-300 text-lg">
              Experience the finest selection from our master chefs
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "刺身盛り合わせ",
                english: "Assorted Sashimi",
                description: "Fresh tuna, salmon, and yellowtail",
                price: "$48",
                image: "/images/products/sashimi-platter.jpg",
              },
              {
                name: "天ぷら海鮮",
                english: "Seafood Tempura",
                description: "Crispy shrimp, fish, and vegetables",
                price: "$38",
                image: "/images/products/tempura-platter.jpg",
              },
              {
                name: "寿司セット",
                english: "Sushi Set",
                description: "12 pieces of chef's selection",
                price: "$42",
                image: "/images/products/salmon-roll.jpg",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/40 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/20 overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Image Section */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.english}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                    {/* Floating Price Tag */}
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-4 py-2 shadow-lg">
                      <span className="text-2xl font-bold text-orange-400 drop-shadow-lg">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-orange-400 mb-1">
                        {item.name}
                      </h3>
                      <p className="text-gray-300 font-medium text-lg">
                        {item.english}
                      </p>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>

                    <Button
                      size="sm"
                      className="w-full bg-white/10 backdrop-blur-md hover:bg-orange-500/90 border border-white/20 hover:border-orange-500 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 group/btn"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Order Now
                        <svg
                          className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                    </Button>
                  </div>

                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500/20 via-orange-400/20 to-orange-500/20 blur-xl" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View Full Menu CTA */}
          <div className="text-center mt-12">
            <Link href="/menu">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-10 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/50 group"
              >
                <span className="flex items-center gap-2">
                  View Full Menu
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-semibold mb-4">
              GET IN TOUCH
            </span>
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent mb-6">
              Reserve Your Experience
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Embark on a culinary journey through authentic Japanese seafood.
              Book your table and let us create unforgettable moments for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur-xl border-orange-500/20 overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
                    <Fish className="w-6 h-6" />
                    Visit Us
                  </h3>

                  <div className="space-y-6">
                    {/* Location */}
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors">
                        <svg
                          className="w-6 h-6 text-orange-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-orange-300 font-semibold mb-1">
                          Location
                        </h4>
                        <p className="text-gray-400">
                          123 Sakura Street, Tokyo District
                        </p>
                        <p className="text-gray-400">Downtown, City 12345</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors">
                        <svg
                          className="w-6 h-6 text-orange-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-orange-300 font-semibold mb-1">
                          Phone
                        </h4>
                        <p className="text-gray-400">+1 (555) 123-4567</p>
                        <p className="text-gray-400 text-sm">
                          Mon - Sun: 11:00 AM - 10:00 PM
                        </p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors">
                        <svg
                          className="w-6 h-6 text-orange-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-orange-300 font-semibold mb-1">
                          Email
                        </h4>
                        <p className="text-gray-400">reservations@ressia.com</p>
                        <p className="text-gray-400">info@ressia.com</p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors">
                        <svg
                          className="w-6 h-6 text-orange-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-orange-300 font-semibold mb-1">
                          Opening Hours
                        </h4>
                        <div className="text-gray-400 space-y-1 text-sm">
                          <p>Monday - Thursday: 11:00 AM - 10:00 PM</p>
                          <p>Friday - Saturday: 11:00 AM - 11:00 PM</p>
                          <p>Sunday: 12:00 PM - 9:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20 overflow-hidden h-64">
                <CardContent className="p-0 h-full">
                  <div className="w-full h-full bg-gradient-to-br from-orange-500/20 to-orange-900/20 flex items-center justify-center">
                    <div className="text-center">
                      <svg
                        className="w-16 h-16 text-orange-400/50 mx-auto mb-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                        />
                      </svg>
                      <p className="text-gray-500 text-sm">
                        Interactive Map Coming Soon
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reservation Form */}
            <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Make a Reservation
                </h3>

                <form className="space-y-6">
                  {/* Name & Email Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-orange-300 font-medium text-sm">
                        Full Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white placeholder:text-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-orange-300 font-medium text-sm">
                        Email Address <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="block text-orange-300 font-medium text-sm">
                      Phone Number <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white placeholder:text-gray-500"
                    />
                  </div>

                  {/* Date, Time, Guests Row */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="block text-orange-300 font-medium text-sm">
                        Date <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white [color-scheme:dark]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-orange-300 font-medium text-sm">
                        Time <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="time"
                        className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white [color-scheme:dark]"
                      />
                    </div>
                    <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="block text-orange-300 font-medium text-sm">
                        Guests <span className="text-orange-500">*</span>
                      </label>
                      <select className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white">
                        <option value="1">1 Person</option>
                        <option value="2">2 People</option>
                        <option value="3">3 People</option>
                        <option value="4">4 People</option>
                        <option value="5">5 People</option>
                        <option value="6">6 People</option>
                        <option value="7+">7+ People</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2">
                    <label className="block text-orange-300 font-medium text-sm">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Any dietary restrictions, allergies, or special occasions we should know about?"
                      className="w-full px-4 py-3 bg-white/5 border border-orange-500/20 rounded-lg focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all duration-300 text-white placeholder:text-gray-500 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-4 text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-500/50 group">
                    <span className="flex items-center justify-center gap-2">
                      Confirm Reservation
                      <svg
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </span>
                  </Button>

                  {/* Privacy Note */}
                  <p className="text-gray-500 text-xs text-center">
                    By submitting this form, you agree to our privacy policy.
                    We'll contact you to confirm your reservation.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-orange-500/20 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Fish className="w-8 h-8 text-orange-500" />
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  海鮮
                </span>
              </div>
              <p className="text-gray-400">
                Authentic Japanese seafood cuisine since 1994.
              </p>
            </div>
            <div>
              <h4 className="text-orange-400 font-semibold mb-4">
                Quick Links
              </h4>
              <div className="space-y-2">
                <button className="block text-gray-400 hover:text-orange-400 transition-colors">
                  About Us
                </button>
                <button className="block text-gray-400 hover:text-orange-400 transition-colors">
                  Menu
                </button>
                <button className="block text-gray-400 hover:text-orange-400 transition-colors">
                  Reservations
                </button>
                <button className="block text-gray-400 hover:text-orange-400 transition-colors">
                  Contact
                </button>
              </div>
            </div>
            <div>
              <h4 className="text-orange-400 font-semibold mb-4">Hours</h4>
              <div className="space-y-2 text-gray-400">
                <p>Mon-Fri: 11:00 AM - 10:00 PM</p>
                <p>Sat-Sun: 10:00 AM - 11:00 PM</p>
                <p>Holidays: 12:00 PM - 9:00 PM</p>
              </div>
            </div>
            <div>
              <h4 className="text-orange-400 font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" /> +81 3-1234-5678
                </p>
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" /> 123 Ocean Drive, Tokyo
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-orange-500/20 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 海鮮 Seafood Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(1deg);
          }
          66% {
            transform: translateY(10px) rotate(-1deg);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float 6s ease-in-out infinite;
          animation-delay: 3s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
