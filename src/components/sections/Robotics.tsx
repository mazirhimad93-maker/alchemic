
"use client";

import React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";

const Robotics = () => {
  const robots = [
    {
      id: "robotics-drone",
      title: "Autonomous Drones",
      tag: "Mobility",
      description: "Next-gen delivery and surveillance systems with real-time obstacle avoidance."
    },
    {
      id: "robotics-tractor",
      title: "Smart Agriculture",
      tag: "Industrial",
      description: "AI-powered tractors and bots that optimize yield and automate harvesting."
    },
    {
      id: "robotics-car",
      title: "Autonomous Vehicles",
      tag: "Transport",
      description: "Full-stack mobility systems controlled by our proprietary LLM intelligence."
    }
  ];

  return (
    <section id="robotics" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="text-primary font-bold tracking-widest text-sm uppercase">Hardware + Intelligence</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Vehicles & Robotics</h2>
            <p className="text-xl text-foreground/70">
              We aren't just building brains; we're building bodies. Our AI systems power the machines that drive our economy.
            </p>
          </div>
        </div>

        <Carousel className="w-full" opts={{ align: "start", loop: true }}>
          <CarouselContent className="-ml-4 md:-ml-8">
            {robots.map((robot) => {
              const img = PlaceHolderImages.find(i => i.id === robot.id);
              return (
                <CarouselItem key={robot.id} className="pl-4 md:pl-8 md:basis-1/2 lg:basis-1/3">
                  <div className="group relative rounded-3xl overflow-hidden bg-secondary/20 border border-white/5 h-full flex flex-col transition-all hover:border-primary/50">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={img?.imageUrl || ""}
                        alt={img?.description || robot.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={img?.imageHint}
                      />
                      <Badge className="absolute top-4 left-4 bg-primary/80 backdrop-blur-md">{robot.tag}</Badge>
                    </div>
                    <div className="p-8 space-y-4 flex-1">
                      <h3 className="text-2xl font-bold">{robot.title}</h3>
                      <p className="text-foreground/70">{robot.description}</p>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="hidden md:flex gap-4 justify-end mt-8 pr-4">
            <CarouselPrevious className="static translate-y-0 rounded-full w-12 h-12 border-white/10 bg-white/5 hover:bg-white/10" />
            <CarouselNext className="static translate-y-0 rounded-full w-12 h-12 border-white/10 bg-white/5 hover:bg-white/10" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Robotics;
