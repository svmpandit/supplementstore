"use client";

import React from "react";
import { Award, ShieldAlert, Truck, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const brandMilestones = [
    { year: "2008", title: "Inception", description: "Supplement Zone was founded in Ramwadi, Nashik, as a small local supplier committed to bringing original supplements to local athletes." },
    { year: "2013", title: "Direct Import Contracts", description: "Established official direct import channels with authorized Indian importers of international brands like ON, Dymatize, and MuscleTech." },
    { year: "2018", title: "Community Reach", description: "Expanded footprint to support local gym chains, crossfit boxes, and sports clubs with genuine certified nutrition." },
    { year: "2023", title: "Digital Platform", description: "Launched our quick-commerce e-commerce portal providing express shipping across Nashik and standard shipping nationwide." }
  ];

  return (
    <div className="pb-16 bg-[#fafafa]">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute right-0 top-0 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-brand-red text-xs font-black uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 fill-brand-red" />
            Serving Since 2008
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Our Brand Story & Dedication
          </h1>
          <p className="text-gray-400 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
            Premier destination for 100% genuine sports nutrition and dietary supplements. We believe fitness achievements deserve authentic fuels.
          </p>
        </div>
      </section>

      {/* Main Content Column */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Story Section (7 columns) */}
        <div className="lg:col-span-7 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm">
          <h2 className="text-2xl font-black text-gray-800 border-b border-gray-50 pb-4">
            Nashik's Premier Sports Nutrition Supplier
          </h2>

          <div className="space-y-4 text-sm text-gray-500 font-medium leading-relaxed">
            <p>
              For nearly two decades, Supplement Zone has been Nashik's premier destination for authentic, high-performance sports nutrition. We understand that achieving your fitness milestones requires more than just sweat; it requires pure, authentic fuel.
            </p>
            <p>
              We vet every supplier and test our products to ensure that whatever you buy from us is 100% genuine, giving you total peace of mind. We stand against counterfeit products and help our customers make informed nutrition choices.
            </p>
            <p>
              Our retail warehouse in Ramwadi, Nashik, services thousands of customers monthly. By shifting online, we bring our factory-direct prices and imported authenticity guarantees straight to your doorstep.
            </p>
          </div>

          {/* Vows Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
            <div className="flex gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-peach border border-brand-peach-dark flex items-center justify-center text-brand-red">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-gray-800">100% Genuine</h4>
                <p className="text-[10px] text-gray-400">Direct brand import seals</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-peach border border-brand-peach-dark flex items-center justify-center text-brand-red">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-gray-800">Quality Vetted</h4>
                <p className="text-[10px] text-gray-400">Lab-tested formulations</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-peach border border-brand-peach-dark flex items-center justify-center text-brand-red">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-gray-800">Fast Delivery</h4>
                <p className="text-[10px] text-gray-400">Nashik & nationwide India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Statistics & Timeline (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Stats Cards */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-5">
            <h3 className="font-black text-gray-800 text-lg border-b border-gray-50 pb-3">Our Track Record</h3>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm font-bold">Years in Business</span>
              <span className="text-2xl font-black text-brand-red">18+ Years</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm font-bold">Happy Clients</span>
              <span className="text-2xl font-black text-brand-red">25,000+</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm font-bold">Import Partners</span>
              <span className="text-2xl font-black text-brand-red">Direct-Only</span>
            </div>

            <div className="p-4 rounded-2xl bg-brand-peach border border-brand-peach-dark text-center">
              <p className="text-xs font-black text-brand-red-dark">Guaranteed Authentic Products</p>
              <p className="text-[10px] text-gray-505 mt-0.5">Scan authenticity codes directly on packaging.</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
            <h3 className="font-black text-gray-800 text-lg border-b border-gray-50 pb-3">Our Milestones</h3>
            <div className="space-y-6 pt-2">
              {brandMilestones.map((milestone) => (
                <div key={milestone.year} className="relative flex gap-4">
                  <div className="text-xs font-black text-brand-red bg-brand-peach border border-brand-peach-dark px-2 py-1 rounded-lg h-fit shrink-0">
                    {milestone.year}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-sm text-gray-850">{milestone.title}</h4>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Direct Import Verification Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-gray-800">
            How We Guarantee Authenticity
          </h2>
          <p className="text-sm text-gray-500 font-medium max-w-3xl leading-relaxed">
            The supplement market is flooded with copies and counterfeit formulations. Here is how we verify that every jar of protein or pre-workout sold by Supplement Zone is 100% genuine:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="space-y-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 text-brand-red">
                <CheckCircle2 className="h-5 w-5" />
                <h4 className="font-extrabold text-sm">Official Importer Tags</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">We only stock tubs with stickers from official authorized Indian importers (e.g. Glanbia, Bright Performance, Karshal, etc.) featuring scratch codes.</p>
            </div>
            
            <div className="space-y-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 text-brand-red">
                <CheckCircle2 className="h-5 w-5" />
                <h4 className="font-extrabold text-sm">Direct Brand Approvals</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">We hold distribution certificates directly from brands, guaranteeing chain of custody from manufacturing facility to our storage warehouse.</p>
            </div>

            <div className="space-y-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-2 text-brand-red">
                <CheckCircle2 className="h-5 w-5" />
                <h4 className="font-extrabold text-sm">Strict Batch Controls</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">Every batch is recorded in our system. You can verify batch numbers, manufacturing dates, and import licenses on any invoice we supply.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
