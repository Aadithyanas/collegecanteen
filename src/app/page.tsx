import Hero from "@/components/landing/Hero";
import FeaturedItems from "@/components/landing/FeaturedItems";
import Categories from "@/components/landing/Categories";
import Testimonials from "@/components/landing/Testimonials";
import Newsletter from "@/components/landing/Newsletter";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Mini Offer Banner */}
      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="gold-gradient p-8 md:p-12 rounded-[3rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-black/10 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 flex flex-col md:row items-center justify-between gap-8 text-black">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-black/10 rounded-3xl flex items-center justify-center">
                  <Gift className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter">Student First Order Deal</h3>
                  <p className="font-medium opacity-80">Use code <span className="font-bold border-b-2 border-black">FRESHER50</span> for 50% off on your first order.</p>
                </div>
              </div>
              <Link href="/menu" className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:bg-zinc-900 transition-all flex items-center gap-2 group">
                Order Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Categories />
      <FeaturedItems />
      <Testimonials />
      
      <Newsletter />
    </>
  );
}
