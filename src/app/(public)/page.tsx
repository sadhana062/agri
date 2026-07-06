"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Shield, Award, Users, Ship, ArrowRight, ArrowUpRight, CheckCircle, Star } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/marketplace");
    }
  };

  const featuredCrops = [
    {
      id: "durum-wheat",
      name: "Organic Golden Durum Wheat",
      category: "Grains",
      price: "$280 / ton",
      quantity: "50 tons available",
      location: "Fresno, California",
      rating: 5,
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=400",
    },
    {
      id: "roma-tomatoes",
      name: "Fresh Red Roma Tomatoes",
      category: "Vegetables",
      price: "$15 / crate",
      quantity: "1,200 crates available",
      location: "Bakersfield, California",
      rating: 4,
      image: "https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=400",
    },
    {
      id: "cardamom-pods",
      name: "Green Cardamom (Bold 8mm)",
      category: "Spices",
      price: "$18 / kg",
      quantity: "500 kg available",
      location: "Kerala, India",
      rating: 5,
      image: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?q=80&w=400",
    },
  ];

  const stats = [
    { number: "$14.2M+", label: "Total Trade Volume" },
    { number: "2,400+", label: "Verified Farmers" },
    { number: "48+", label: "Export Countries" },
    { number: "99.4%", label: "Contract Fulfillment Rate" },
  ];

  const partners = [
    "Cargill Global",
    "Archer Daniels Midland",
    "Louis Dreyfus",
    "Bunge Limited",
    "Olam International",
    "Wilmar International",
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-b from-emerald-50/50 to-transparent dark:from-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3.5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-200/50 dark:border-emerald-800/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Shield className="h-4.5 w-4.5" />
              Verified Global Agricultural Supply Chain
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none mb-6">
              Connecting Certified Farms with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Global Enterprises</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2.5xl mx-auto leading-relaxed">
              AgriBridge Global directly connects agricultural producers with verified companies, ensuring transparency, secure transactions, and audited procurement contracts.
            </p>

            {/* Global Search Bar */}
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto mb-12 flex items-center p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-100 dark:shadow-none focus-within:ring-2 focus-within:ring-emerald-500">
              <Search className="text-slate-400 ml-3 h-5 w-5 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crops, grains, categories (e.g. wheat, cardamom)..."
                className="w-full bg-transparent px-3 py-3 text-slate-800 dark:text-white placeholder-slate-400 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all"
              >
                Search
              </button>
            </form>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="/auth/register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 shadow-lg transition-all"
              >
                Register Organization
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/marketplace"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 border border-slate-200 dark:border-slate-800 text-sm font-semibold rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners section */}
      <section className="py-12 bg-white dark:bg-slate-950 border-y border-slate-200/60 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
            Empowering procurement teams at leading global corporations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center text-center font-bold text-slate-400 dark:text-slate-600 text-sm">
            {partners.map((partner) => (
              <div key={partner} className="hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 text-center shadow-sm">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Crops section */}
      <section className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Featured Crop Batches
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
                Fresh bulk listings ready for contract offers from verified enterprise buyers.
              </p>
            </div>
            <Link
              href="/marketplace"
              className="hidden sm:inline-flex items-center text-emerald-600 hover:text-emerald-700 text-sm font-bold gap-1"
            >
              View all listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCrops.map((crop) => (
              <div key={crop.id} className="group bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col">
                <div className="relative aspect-16/10 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 dark:text-white border border-slate-200/10">
                    {crop.category}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      {crop.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mb-4 flex items-center gap-1">
                      Origin: {crop.location}
                    </p>
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: crop.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase">Pricing</p>
                      <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{crop.price}</p>
                    </div>
                    <Link
                      href="/marketplace"
                      className="p-3 bg-white dark:bg-slate-800 hover:bg-emerald-600 dark:hover:bg-emerald-600 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-white dark:hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2.5xl mx-auto mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              B2B Marketplace Workflow
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
              A transparent, safe, and audited procurement environment built for agricultural traders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* For Farmers */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <div className="bg-emerald-50 dark:bg-emerald-950/50 p-4 rounded-2xl w-fit mb-6">
                <Award className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">For Farmers</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Create Farm Profile</h4>
                    <p className="text-sm text-slate-500">Provide details on location, size, and export histories.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">List Agricultural Crops</h4>
                    <p className="text-sm text-slate-500">Add batch quantities, grade specifications, and pricing terms.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Fulfill Contracts & Receive Payments</h4>
                    <p className="text-sm text-slate-500">Accept company orders and secure payments via Escrow bank transfers.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* For Buying Companies */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <div className="bg-teal-50 dark:bg-teal-950/50 p-4 rounded-2xl w-fit mb-6">
                <Ship className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">For Buyers</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 font-bold flex items-center justify-center flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Submit Corporate Documentation</h4>
                    <p className="text-sm text-slate-500">Upload GST, registration proof, and Import-Export Licenses.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 font-bold flex items-center justify-center flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Obtain Verified Badge</h4>
                    <p className="text-sm text-slate-500">Admins review your credentials to approve purchasing privileges.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 font-bold flex items-center justify-center flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Procure Crop Batches</h4>
                    <p className="text-sm text-slate-500">Place bulk orders, track shipping logistics, and update audit log histories.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories & Testimonials */}
      <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2.5xl mx-auto mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Success Stories
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
              See how AgriBridge Global assists farmers and agricultural traders worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-emerald-500 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-emerald-500" />)}
                </div>
                <p className="text-slate-700 dark:text-slate-300 italic mb-8 leading-relaxed">
                  "Sourcing premium crops directly from verified farms has historically been a legal and logistically complex bottleneck. Using AgriBridge Global, we verified our license in 24 hours and purchased 50 tons of organic wheat in one transaction, backed by automated audit logging."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center">MH</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Marcus Helberg</h4>
                  <p className="text-xs text-slate-500">Head of Procurement, ADM Europe</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-emerald-500 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-emerald-500" />)}
                </div>
                <p className="text-slate-700 dark:text-slate-300 italic mb-8 leading-relaxed">
                  "AgriBridge Global has expanded our farm business to overseas corporate clients we couldn't reach before. The payment tracking and order statuses keep our harvests moving and paid for on time."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center">JD</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">John Doe</h4>
                  <p className="text-xs text-slate-500">CEO, Harvest Gold Estates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Call to Action Section */}
      <section className="py-20 bg-slate-900 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-950/40 via-transparent to-transparent"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-display text-3xl sm:text-5xl font-black mb-6 tracking-tight">
            Ready to Streamline Your Agricultural Supply Chain?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-10 max-w-2.5xl mx-auto leading-relaxed">
            Create an AgriBridge account today. Whether you're a grower listing harvests or a global company importing bulk crops, our platform provides security and efficiency.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/auth/register"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-emerald-950"
            >
              Sign Up As Buyer
            </Link>
            <Link
              href="/auth/register?role=FARMER"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-xl transition-colors"
            >
              Sign Up As Farmer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
