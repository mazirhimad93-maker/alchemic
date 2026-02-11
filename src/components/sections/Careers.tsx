
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const Careers = () => {
  const careerImg = PlaceHolderImages.find(img => img.id === "careers-office");

  return (
    <section id="careers" className="py-24 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto rounded-[3rem] overflow-hidden bg-secondary/20 border border-white/5">
        <div className="grid lg:grid-cols-2">
          <div className="p-12 md:p-20 space-y-8">
            <span className="text-primary font-bold tracking-widest text-sm uppercase">Join the Mission</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">Help Us Build the Future of AI Systems</h2>
            <p className="text-xl text-foreground/70">
              We are looking for world-class developers, roboticists, and AI engineers who are passionate about building real-world solutions.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                <span className="font-bold">Senior Robotics Engineer</span>
                <ArrowRight size={20} className="text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                <span className="font-bold">LLM Research Scientist</span>
                <ArrowRight size={20} className="text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                <span className="font-bold">SaaS Backend Developer (Go/Rust)</span>
                <ArrowRight size={20} className="text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </div>
            </div>

            <Button size="lg" className="rounded-full px-8 bg-primary mt-4">View All Positions</Button>
          </div>
          
          <div className="relative hidden lg:block">
            <Image
              src={careerImg?.imageUrl || ""}
              alt={careerImg?.description || "Careers at Poutreach"}
              fill
              className="object-cover"
              data-ai-hint={careerImg?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-secondary/40" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
