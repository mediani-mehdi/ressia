"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Users,
  Award,
  Clock,
  MapPin,
  Phone,
  ChefHat,
  Heart,
  Fish,
  Sparkles,
  TrendingUp,
  Target,
} from "lucide-react";

export default function About() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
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
                { name: "Contact", href: "/#contact" },
              ].map((item) => (
                <Link key={item.name} href={item.href}>
                  <button
                    className={`px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:text-orange-400 ${
                      item.name === "About"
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
      <section className="relative min-h-[70vh] flex items-center justify-center z-10 pt-20 overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
            alt="Restaurant interior"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          {/* Multi-layer Glass Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
        </div>

        {/* Glass Panel Container */}
        <div className="container mx-auto px-6 text-center relative z-20">
          <div className="max-w-5xl mx-auto">
            {/* Frosted Glass Card */}
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 shadow-2xl shadow-black/50">
              <div className="animate-fade-in-up space-y-8">
                {/* Glass Badge */}
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-lg">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                  <span className="text-orange-400 font-semibold text-sm">
                    Est. 1994 - 30 Years of Excellence
                  </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-black leading-none">
                  <span className="block bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent animate-gradient drop-shadow-lg">
                    Our Story
                  </span>
                  <span className="block text-5xl md:text-7xl text-gray-300 font-light mt-4 drop-shadow-lg">
                    私たちの物語
                  </span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                  A journey of passion, tradition, and culinary excellence that
                  spans three decades
                </p>

                {/* Decorative Divider */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <div className="h-px w-20 bg-gradient-to-r from-transparent to-orange-400/50" />
                  <Fish className="w-6 h-6 text-orange-400" />
                  <div className="h-px w-20 bg-gradient-to-l from-transparent to-orange-400/50" />
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="flex justify-center pt-12">
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-md bg-white/5 animate-bounce shadow-lg">
                <div className="w-1 h-3 bg-orange-400 rounded-full mt-2 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Story Content */}
            <div className="space-y-8 order-2 lg:order-1">
              {/* Beginning Card */}
              <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-500">
                <CardContent className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-500/10 backdrop-blur-md rounded-xl">
                      <Fish className="w-6 h-6 text-orange-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-orange-400">
                      The Beginning
                    </h2>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Founded in 1994 by Master Chef Tanaka, our restaurant began
                    as a small 8-seat establishment in the heart of Tokyo's fish
                    market. With a vision to share the purity of Japanese
                    seafood with the world, we've grown into an internationally
                    recognized dining destination.
                  </p>
                </CardContent>
              </Card>

              {/* Philosophy Card */}
              <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-500">
                <CardContent className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-500/10 backdrop-blur-md rounded-xl">
                      <Target className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-orange-400">
                      Our Philosophy
                    </h3>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed italic">
                    "Simplicity is the ultimate sophistication" - we believe in
                    letting the natural flavors of our premium seafood shine
                    through minimal intervention and maximum respect for the
                    ingredients.
                  </p>
                </CardContent>
              </Card>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Award,
                    label: "Michelin Stars",
                    value: "3",
                    color: "from-orange-500 to-orange-600",
                  },
                  {
                    icon: Users,
                    label: "Happy Diners",
                    value: "1M+",
                    color: "from-orange-400 to-orange-500",
                  },
                  {
                    icon: ChefHat,
                    label: "Master Chefs",
                    value: "12",
                    color: "from-orange-600 to-orange-700",
                  },
                  {
                    icon: Heart,
                    label: "Years Legacy",
                    value: "30+",
                    color: "from-orange-500 to-orange-600",
                  },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="group bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-orange-500/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/20"
                  >
                    <CardContent className="p-6 text-center space-y-3">
                      <div className="p-3 bg-orange-500/10 rounded-xl mx-auto w-fit group-hover:bg-orange-500/20 transition-colors">
                        <stat.icon className="w-8 h-8 text-orange-400" />
                      </div>
                      <div
                        className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-400 font-medium">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right: Chef Showcase */}
            <div className="relative order-1 lg:order-2">
              <Card className="bg-white/5 backdrop-blur-2xl border border-white/10 overflow-hidden">
                <CardContent className="p-0">
                  {/* Image Placeholder with Glass Effect */}
                  <div className="relative h-[500px] bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-transparent">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-6">
                        <div className="relative inline-block">
                          <div className="p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20">
                            <ChefHat className="w-32 h-32 text-orange-400" />
                          </div>
                          <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="p-8 bg-gradient-to-t from-black/60 to-transparent backdrop-blur-sm">
                    <div className="text-center space-y-3">
                      <h3 className="text-3xl font-bold text-orange-400">
                        Master Kenji Tanaka
                      </h3>
                      <p className="text-gray-300 text-lg">
                        Founder & Executive Chef
                      </p>
                      <div className="flex items-center justify-center gap-4 pt-4">
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 px-4 py-1">
                          30+ Years Experience
                        </Badge>
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 px-4 py-1">
                          3rd Generation
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-300 text-lg">
              The masters behind your extraordinary dining experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Kenji Tanaka",
                role: "Executive Chef",
                experience: "30+ Years",
                specialty: "Sushi & Sashimi",
                description:
                  "Third-generation sushi master with expertise in traditional Edo-style techniques.",
              },
              {
                name: "Yuki Yamamoto",
                role: "Head Chef",
                experience: "15+ Years",
                specialty: "Tempura & Grilled",
                description:
                  "Expert in contemporary Japanese cuisine with a focus on innovative presentations.",
              },
              {
                name: "Hiroshi Sato",
                role: "Sous Chef",
                experience: "12+ Years",
                specialty: "Ramen & Noodles",
                description:
                  "Specialist in regional Japanese noodle dishes and broth preparations.",
              },
            ].map((member, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-lg border-orange-500/20 hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
              >
                <CardContent className="p-8">
                  <div className="w-full h-48 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-lg mb-6 flex items-center justify-center group-hover:from-orange-500/30 group-hover:to-orange-600/30 transition-all duration-300">
                    <ChefHat className="w-20 h-20 text-orange-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-orange-400 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 mb-4">{member.role}</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Experience:</span>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                        {member.experience}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Specialty:</span>
                      <span className="text-sm text-orange-400">
                        {member.specialty}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-4">
              Our Values
            </h2>
            <p className="text-gray-300 text-lg">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Freshness",
                subtitle: "朝獲れ",
                description: "Daily sourced from Tsukiji Fish Market",
                icon: Fish,
              },
              {
                title: "Tradition",
                subtitle: "伝統",
                description: "Centuries-old techniques preserved",
                icon: Award,
              },
              {
                title: "Innovation",
                subtitle: "革新",
                description: "Modern twists on classic dishes",
                icon: ChefHat,
              },
              {
                title: "Excellence",
                subtitle: "卓越",
                description: "Uncompromising quality standards",
                icon: Star,
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-lg border-orange-500/20 hover:bg-white/10 transition-all duration-300 hover:scale-105 text-center"
              >
                <CardContent className="p-6">
                  <value.icon className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-orange-400 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{value.subtitle}</p>
                  <p className="text-gray-300 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section className="relative py-20 z-10">
        <div className="container mx-auto px-6">
          <Card className="bg-white/5 backdrop-blur-xl border-orange-500/20 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold text-orange-400 mb-6">
                Visit Us Today
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Experience the authentic taste of Japanese seafood cuisine in
                our elegant dining room
              </p>
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="space-y-2">
                  <MapPin className="w-6 h-6 text-orange-400 mx-auto" />
                  <p className="text-orange-400 font-semibold">Location</p>
                  <p className="text-gray-300">
                    123 Ocean Drive
                    <br />
                    Tokyo Bay, Japan
                  </p>
                </div>
                <div className="space-y-2">
                  <Clock className="w-6 h-6 text-orange-400 mx-auto" />
                  <p className="text-orange-400 font-semibold">Hours</p>
                  <p className="text-gray-300">
                    Mon-Fri: 11:00 AM - 10:00 PM
                    <br />
                    Sat-Sun: 10:00 AM - 11:00 PM
                  </p>
                </div>
                <div className="space-y-2">
                  <Phone className="w-6 h-6 text-orange-400 mx-auto" />
                  <p className="text-orange-400 font-semibold">Contact</p>
                  <p className="text-gray-300">
                    +81 3-1234-5678
                    <br />
                    reservation@kaisen.jp
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-bold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30"
              >
                Make Reservation
              </Button>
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
