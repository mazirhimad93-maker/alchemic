
import React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Cpu, Eye, Zap, ShieldCheck } from "lucide-react";

const Technology = () => {
  const techImg = PlaceHolderImages.find(img => img.id === "tech-vision");

  const techFeatures = [
    {
      icon: <Zap className="text-primary" />,
      title: "LLM Orchestration",
      description: "Proprietary models optimized for real-time machine control and business logic."
    },
    {
      icon: <Eye className="text-primary" />,
      title: "Computer Vision",
      description: "High-fidelity environmental awareness for drones and autonomous mobility."
    },
    {
      icon: <Cpu className="text-primary" />,
      title: "Edge Intelligence",
      description: "Decentralized AI agents that run directly on hardware for zero-latency execution."
    },
    {
      icon: <ShieldCheck className="text-primary" />,
      title: "Safe Autonomy",
      description: "Redundant control systems and formal verification for critical industrial machines."
    }
  ];

  return (
    <section id="technology" className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-video lg:aspect-square rounded-full border-[16px] border-white/5 p-8 flex items-center justify-center">
            <div className="relative w-full h-full rounded-full overflow-hidden">
               <Image
                src={techImg?.imageUrl || ""}
                alt={techImg?.description || "Tech Vision"}
                fill
                className="object-cover opacity-80"
                data-ai-hint={techImg?.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/30" />
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-widest text-sm uppercase">Core Platform</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">Built on Foundational Intelligence</h2>
              <p className="text-xl text-foreground/70">
                Poutreach isn't just an interface; it's a deep-tech stack designed for scale, speed, and reliability.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {techFeatures.map((feature, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold">{feature.title}</h4>
                  <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
