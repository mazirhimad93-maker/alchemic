
import React from "react";
import Link from "next/link";
import { Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center font-bold text-white">
              P
            </div>
            <span className="text-xl font-bold tracking-tighter">POUTREACH</span>
          </Link>
          <p className="text-foreground/60 text-sm leading-relaxed">
            Building highly advanced AI systems to simplify humanity. From foundational LLMs to autonomous robotics.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-foreground/40 hover:text-primary transition-colors"><Twitter size={20} /></Link>
            <Link href="#" className="text-foreground/40 hover:text-primary transition-colors"><Linkedin size={20} /></Link>
            <Link href="#" className="text-foreground/40 hover:text-primary transition-colors"><Github size={20} /></Link>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold">Products</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li><Link href="#models" className="hover:text-foreground">Poutreach LLMs</Link></li>
            <li><Link href="#robotics" className="hover:text-foreground">Robotics & Vehicles</Link></li>
            <li><Link href="#technology" className="hover:text-foreground">Intelligence Layer</Link></li>
            <li><Link href="#" className="hover:text-foreground">Enterprise API</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold">Company</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li><Link href="#" className="hover:text-foreground">About Us</Link></li>
            <li><Link href="#careers" className="hover:text-foreground">Careers</Link></li>
            <li><Link href="#" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-foreground">Terms of Service</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold">Contact</h4>
          <p className="text-sm text-foreground/60">
            100 Future Way, Suite 500<br />
            San Francisco, CA 94105
          </p>
          <p className="text-sm font-bold text-primary">hello@poutreach.com</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/40 uppercase tracking-widest">
        <span>&copy; {new Date().getFullYear()} Poutreach.com. All rights reserved.</span>
        <span>Designed for the future of humanity.</span>
      </div>
    </footer>
  );
};

export default Footer;
