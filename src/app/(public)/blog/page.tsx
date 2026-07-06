import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, User } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "Impact of Climate Shifts on Global Wheat Sourcing",
      excerpt: "Analyzing crop yields across California and how direct trade channels help farmers mitigate pricing fluctuations.",
      date: "June 10, 2026",
      author: "Dr. Sarah Jenkins",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=400",
    },
    {
      title: "Understanding Import-Export Compliance for Grains",
      excerpt: "A comprehensive guide on documentation, custom inspections, and verification requirements for international buyers.",
      date: "May 28, 2026",
      author: "David Vance",
      image: "https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=400",
    },
    {
      title: "Escrow Systems and Security in B2B Agricultural Trade",
      excerpt: "How transparent transaction trackers protect capital and guarantee grade compliance for agricultural buyers.",
      date: "May 15, 2026",
      author: "Elena Rostov",
      image: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?q=80&w=400",
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Knowledge Hub</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            AgriBridge Global Blog
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            International agriculture pricing updates, supply chain analysis, and export guidebooks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group">
              <div className="aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex gap-4 text-xs font-semibold text-slate-400 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                  <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 text-xs font-bold flex items-center gap-1">
                    Read Report <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
