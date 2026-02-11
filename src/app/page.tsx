
import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import Software from "@/components/sections/Software";
import Robotics from "@/components/sections/Robotics";
import Technology from "@/components/sections/Technology";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Software />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Robotics />
        <Technology />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
