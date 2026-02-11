
"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image/Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || ""}
          alt={heroImage?.description || "Hero Background"}
          fill
          className="object-cover opacity-60 scale-105 animate-reveal"
          priority
          data-ai-hint={heroImage?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none text-white">
            APPLIED AI <br /> FOR THE REAL WORLD
          </h1>
          <p className="text-lg md:text-2xl text-foreground/80 max-w-2xl mx-auto font-medium">
            Building the next generation of intelligence for software systems and autonomous machines. 
            Automating the complex, for a more efficient humanity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="rounded-full text-lg px-10 py-7 bg-primary hover:bg-primary/90">
              Explore the Platform
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-lg px-10 py-7 border-white/20 hover:bg-white/10">
              Request a Demo
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-white/50" />
      </div>
    </section>
  );
};

export default Hero;
