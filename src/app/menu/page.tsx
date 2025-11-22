"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Fish,
  Utensils,
  Clock,
  Sparkles,
  ChefHat,
  Waves,
} from "lucide-react";

export default function Menu() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("sashimi");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { id: "sashimi", name: "刺身 Sashimi", icon: Fish },
    { id: "sushi", name: "寿司 Sushi", icon: Utensils },
    { id: "tempura", name: "天ぷら Tempura", icon: Sparkles },
    { id: "grilled", name: "焼き物 Grilled", icon: ChefHat },
    { id: "special", name: "特別 Special", icon: Star },
  ];

  const menuItems = {
    sashimi: [
      {
        name: "マグロ",
        english: "Tuna Sashimi",
        description: "Bluefin tuna, fresh from Tsukiji market",
        price: "$28",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/tuna-sashimi.jpg",
      },
      {
        name: "サーモン",
        english: "Salmon Sashimi",
        description: "Atlantic salmon, buttery texture",
        price: "$22",
        popular: false,
        chef: "Chef Tanaka",
        image: "/images/products/salmon-sashimi.jpg",
      },
      {
        name: "ハマチ",
        english: "Yellowtail Sashimi",
        description: "Japanese amberjack, rich flavor",
        price: "$24",
        popular: true,
        chef: "Chef Yamamoto",
        image: "/images/products/yellowtail-sashimi.jpg",
      },
      {
        name: "ホタテ",
        english: "Scallop Sashimi",
        description: "Hokkaido scallops, sweet and tender",
        price: "$26",
        popular: false,
        chef: "Chef Tanaka",
        image: "/images/products/scallop-sashimi.jpg",
      },
    ],
    sushi: [
      {
        name: "マグロ軍艦",
        english: "Tuna Gunkan",
        description: "Tuna with scallion and sesame seeds",
        price: "$8",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/tuna-gunkan.jpg",
      },
      {
        name: "サーモンロール",
        english: "Salmon Roll",
        description: "Fresh salmon with avocado",
        price: "$12",
        popular: false,
        chef: "Chef Sato",
        image: "/images/products/salmon-roll.jpg",
      },
      {
        name: "うに軍艦",
        english: "Uni Gunkan",
        description: "Sea urchin, premium delicacy",
        price: "$18",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/uni-gunkan.jpg",
      },
      {
        name: "えび天巻き",
        english: "Shrimp Tempura Roll",
        description: "Crispy shrimp tempura with cucumber",
        price: "$14",
        popular: false,
        chef: "Chef Yamamoto",
        image: "/images/products/shrimp-tempura-roll.jpg",
      },
    ],
    tempura: [
      {
        name: "海老天",
        english: "Shrimp Tempura",
        description: "Jumbo shrimp, light and crispy",
        price: "$18",
        popular: true,
        chef: "Chef Yamamoto",
        image: "/images/products/shrimp-tempura.jpg",
      },
      {
        name: "野菜天",
        english: "Vegetable Tempura",
        description: "Seasonal vegetables assortment",
        price: "$16",
        popular: false,
        chef: "Chef Sato",
        image: "/images/products/vegetable-tempura.jpg",
      },
      {
        name: "かき天",
        english: "Oyster Tempura",
        description: "Fresh oysters with special batter",
        price: "$20",
        popular: true,
        chef: "Chef Yamamoto",
        image: "/images/products/oyster-tempura.jpg",
      },
      {
        name: "白身魚天",
        english: "White Fish Tempura",
        description: "Seasonal white fish fillet",
        price: "$17",
        popular: false,
        chef: "Chef Sato",
        image: "/images/products/white-fish-tempura.jpg",
      },
    ],
    grilled: [
      {
        name: "塩サバ",
        english: "Salted Mackerel",
        description: "Grilled mackerel with sea salt",
        price: "$19",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/grilled-mackerel.jpg",
      },
      {
        name: "うなぎ蒲焼",
        english: "Grilled Eel",
        description: "Freshwater eel with sweet soy sauce",
        price: "$32",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/grilled-eel.jpg",
      },
      {
        name: "イカ焼き",
        english: "Grilled Squid",
        description: "Fresh squid with lemon",
        price: "$21",
        popular: false,
        chef: "Chef Yamamoto",
        image: "/images/products/grilled-squid.jpg",
      },
      {
        name: "ホタテ焼き",
        english: "Grilled Scallop",
        description: "Large scallops with butter",
        price: "$24",
        popular: false,
        chef: "Chef Sato",
        image: "/images/products/grilled-scallop.jpg",
      },
    ],
    special: [
      {
        name: "海鮮丼",
        english: "Kaisen Donburi",
        description: "Assorted sashimi over rice",
        price: "$38",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/kaisen-donburi.jpg",
      },
      {
        name: "しゃぶしゃぶ",
        english: "Shabu Shabu",
        description: "Paper-thin beef and seafood hot pot",
        price: "$45",
        popular: true,
        chef: "Chef Yamamoto",
        image: "/images/products/shabu-shabu.jpg",
      },
      {
        name: "てんぷら盛り合わせ",
        english: "Tempura Platter",
        description: "Chef's selection of tempura",
        price: "$35",
        popular: false,
        chef: "Chef Yamamoto",
        image: "/images/products/tempura-platter.jpg",
      },
      {
        name: "お刺身盛り合わせ",
        english: "Sashimi Platter",
        description: "Premium sashimi assortment",
        price: "$48",
        popular: true,
        chef: "Chef Tanaka",
        image: "/images/products/sashimi-platter.jpg",
      },
    ],
  };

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
                { name: "Contact", href: "/#contact" },
              ].map((item) => (
                <Link key={item.name} href={item.href}>
                  <button
                    className={`px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:text-orange-400 ${
                      item.name === "Menu"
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
      <section className="relative min-h-[60vh] flex items-center justify-center z-10 pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80" />

        <div className="container mx-auto px-6 text-center relative z-20">
          <div className="animate-fade-in-up space-y-6">
            <h1 className="text-5xl md:text-7xl font-black leading-none">
              <span className="block bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent animate-gradient">
                Our Menu
              </span>
              <span className="block text-4xl md:text-6xl text-gray-400 font-light mt-2">
                メニュー
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience the finest Japanese seafood cuisine, crafted with
              passion and precision
            </p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="relative py-12 z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-black font-semibold"
                    : "bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20"
                }`}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="relative pb-20 z-10">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {menuItems[activeCategory].map((item, index) => (
              <Card
                key={index}
                className="group relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:border-orange-500/40 transition-all duration-500 overflow-hidden rounded-2xl hover:shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2"
              >
                <CardContent className="p-0">
                  {/* Image Container with Glass Effect */}
                  <div className="relative w-full aspect-square overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.english}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />

                    {/* Glass Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                    {/* Popular Badge */}
                    {item.popular && (
                      <Badge className="absolute top-3 right-3 bg-orange-500/95 backdrop-blur-md text-white border-0 shadow-lg shadow-orange-500/50 px-3 py-1">
                        <Star className="w-3 h-3 mr-1 fill-white" />
                        Popular
                      </Badge>
                    )}

                    {/* Floating Glass Price Tag */}
                    <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-4 py-2 shadow-lg">
                      <span className="text-2xl font-bold text-orange-400 drop-shadow-lg">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* Content with Glass Effect */}
                  <div className="relative p-5 bg-gradient-to-b from-white/[0.05] to-transparent backdrop-blur-sm">
                    {/* Japanese Name */}
                    <h3 className="text-xl font-bold text-orange-400 mb-1 tracking-wide">
                      {item.name}
                    </h3>

                    {/* English Name */}
                    <p className="text-white/90 font-medium mb-2 text-sm">
                      {item.english}
                    </p>

                    {/* Description */}
                    <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Chef Info */}
                    <div className="flex items-center gap-1.5 mb-4">
                      <div className="p-1.5 bg-orange-500/10 rounded-lg">
                        <ChefHat className="w-3.5 h-3.5 text-orange-400" />
                      </div>
                      <span className="text-xs text-gray-400">{item.chef}</span>
                    </div>

                    {/* Glass Button */}
                    <Button
                      size="sm"
                      className="w-full bg-white/10 backdrop-blur-md hover:bg-orange-500/90 border border-white/20 hover:border-orange-500 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 group/btn"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Add to Order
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
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </span>
                    </Button>
                  </div>

                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/20 via-orange-400/20 to-orange-500/20 blur-xl" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-4">
              Special Offers
            </h2>
            <p className="text-gray-300 text-lg">
              Limited time seasonal delicacies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-orange-400">
                    Chef's Omakase
                  </h3>
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                    Limited
                  </Badge>
                </div>
                <p className="text-gray-300 mb-6">
                  Trust our master chef to create a personalized dining
                  experience with the day's finest selections
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">Duration: 2 hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">Courses: 8-10 dishes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Waves className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">Seasonal ingredients</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-orange-400">
                    $120
                  </span>
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold">
                    Reserve Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-orange-400">
                    Weekend Brunch
                  </h3>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    Available
                  </Badge>
                </div>
                <p className="text-gray-300 mb-6">
                  Exclusive weekend menu featuring premium seafood and
                  traditional Japanese breakfast items
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">
                      Saturday & Sunday: 10 AM - 2 PM
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">Unlimited servings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-300">Includes sake pairing</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-orange-400">
                    $65
                  </span>
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold">
                    Book Table
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold text-orange-400 mb-6">
                Experience Ocean's Finest
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Reserve your table and experience the finest Japanese seafood
                cuisine
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30"
                >
                  Make Reservation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold px-8 py-6 text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  View Full Menu
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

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

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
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
