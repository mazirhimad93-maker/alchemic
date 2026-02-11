
import React from "react";

const Mission = () => {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">Our Vision</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tight">The AI Infrastructure for the Real World</h2>
        
        <div className="grid md:grid-cols-3 gap-12 mt-16 text-left">
          <div className="p-8 rounded-3xl bg-secondary/30 border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">01</div>
            <h3 className="text-2xl font-bold">Unify Systems</h3>
            <p className="text-foreground/70 leading-relaxed">
              We bridge the gap between digital intelligence and physical execution. From SaaS platforms to autonomous robots, we create one cohesive ecosystem.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-secondary/30 border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">02</div>
            <h3 className="text-2xl font-bold">Practical Impact</h3>
            <p className="text-foreground/70 leading-relaxed">
              No hype, just results. We focus on real-world problems in agriculture, mobility, and enterprise operations that demand advanced automation today.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-secondary/30 border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">03</div>
            <h3 className="text-2xl font-bold">Human Scale</h3>
            <p className="text-foreground/70 leading-relaxed">
              Our mission is to empower humanity by reducing complexity. We build tools that make businesses easier to run and industries faster to evolve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
