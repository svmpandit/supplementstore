import React from "react";
import { ShieldAlert, Award, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";

export const AboutSection: React.FC = () => {
  const yearsInBusiness = new Date().getFullYear() - parseInt(siteConfig.inceptionYear);

  return (
    <section id="about-section" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-b border-gray-100">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-peach border border-brand-peach-dark text-brand-red text-xs font-black">
              Established {siteConfig.inceptionYear}
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black text-gray-800 leading-tight">
              Our Story & Dedication to Fitness
            </h2>
            
            <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
              For nearly two decades, {siteConfig.name} has been {siteConfig.city}'s premier destination for authentic, high-performance sports nutrition. We understand that achieving your fitness milestones requires more than just sweat; it requires pure, authentic fuel.
            </p>

            <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
              We vet every supplier and test our products to ensure that whatever you buy from us is 100% genuine, giving you total peace of mind. We stand against counterfeit products and help our customers make informed nutrition choices.
            </p>

            {/* Feature lists */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="flex gap-3">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-brand-red">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">100% Genuine</h4>
                  <p className="text-[10px] text-gray-400">Direct brand import seals</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-brand-red">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Quality Vetted</h4>
                  <p className="text-[10px] text-gray-400">Lab-tested formulations</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-brand-red">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Fast Delivery</h4>
                  <p className="text-[10px] text-gray-400">{siteConfig.city} & nationwide India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive stats / graphics column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl max-w-sm w-full space-y-6">
              <h3 className="font-black text-gray-800 text-lg border-b border-gray-50 pb-3">{siteConfig.name}</h3>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm font-bold">Years in Business</span>
                <span className="text-3xl font-black text-brand-red">{yearsInBusiness}+ Years</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm font-bold">Happy Clients</span>
                <span className="text-3xl font-black text-brand-red">25,000+</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm font-bold">Products Catalog</span>
                <span className="text-3xl font-black text-brand-red">100% Vetted</span>
              </div>

              <div className="p-4 rounded-2xl bg-brand-peach border border-brand-peach-dark text-center">
                <p className="text-xs font-black text-brand-red-dark">Guaranteed Authentic Products</p>
                <p className="text-[10px] text-gray-500 mt-0.5">Scan authenticity codes directly on packaging.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
