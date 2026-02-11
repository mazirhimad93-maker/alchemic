
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";

const Software = () => {
  const softwareImg = PlaceHolderImages.find(img => img.id === "software-outreach");

  return (
    <section id="models" className="py-24 md:py-32 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold">
              Foundational Models
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Poutreach LLMs</h2>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Custom-trained Large Language Models optimized for real-world reasoning, industrial automation, and complex agentic workflows.
            </p>
            
            <ul className="grid sm:grid-cols-2 gap-4">
              {[
                "Multi-modal Reasoning",
                "Low-latency Edge Inference",
                "Context-Aware Agentic Flows",
                "Secure On-premise Deployment",
                "Advanced Tool Use & RAG",
                "Fine-tuned Industrial Logic"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 size={18} className="text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full px-8 bg-primary">Explore Our Models</Button>
              <Button size="lg" variant="ghost" className="rounded-full px-8 hover:bg-white/5">API Documentation</Button>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-video rounded-3xl overflow-hidden border border-white/10 order-1 lg:order-2">
            <Image
              src={softwareImg?.imageUrl || ""}
              alt={softwareImg?.description || "LLM Architecture Visualization"}
              fill
              className="object-cover"
              data-ai-hint={softwareImg?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Software;
