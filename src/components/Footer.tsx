import React from "react";
import { Youtube, Instagram, Facebook, Twitter, Award, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 py-12 px-6 md:px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Information Column */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl text-white tracking-widest">CULT.FIT</span>
            <span className="bg-brand-pink/15 text-brand-pink text-[10px] font-bold px-2 py-0.5 rounded-full border border-brand-pink/30 uppercase tracking-widest">Premium</span>
          </div>
          <p className="font-sans text-xs text-neutral-400 leading-relaxed max-w-xs">
            Transform your health routine inside boutique functional centers. High intensity, expert guidance, and an authentic community showing up daily.
          </p>
          <div className="flex items-center gap-3 pt-2 text-neutral-400">
            <a href="#" className="hover:text-brand-yellow transition-colors" title="Instagram">
              <Instagram size={18} />
            </a>
            <a href="#" className="hover:text-brand-yellow transition-colors" title="Twitter">
              <Twitter size={18} />
            </a>
            <a href="#" className="hover:text-brand-yellow transition-colors" title="Youtube">
              <Youtube size={18} />
            </a>
            <a href="#" className="hover:text-brand-yellow transition-colors" title="Facebook">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Company Column */}
        <div>
          <h4 className="font-condensed text-sm font-bold uppercase tracking-widest text-neutral-200 mb-4">
            Company
          </h4>
          <ul className="space-y-2 font-sans text-xs text-neutral-400">
            <li><a href="#" className="hover:text-white transition-colors">About Cult</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Elite Workplaces</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers (We're hiring!)</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Partner with Cult</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Press & Media</a></li>
          </ul>
        </div>

        {/* Products Column */}
        <div>
          <h4 className="font-condensed text-sm font-bold uppercase tracking-widest text-neutral-200 mb-4">
            Workouts
          </h4>
          <ul className="space-y-2 font-sans text-xs text-neutral-400">
            <li><a href="#" className="hover:text-white transition-colors">Cult Pass Elite</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cult Pass Pro</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mindbody Yoga Loft</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Boutique Gyms</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cult Sport Gear</a></li>
          </ul>
        </div>

        {/* Support Column */}
        <div>
          <h4 className="font-condensed text-sm font-bold uppercase tracking-widest text-neutral-200 mb-4">
            Support
          </h4>
          <ul className="space-y-2 font-sans text-xs text-neutral-400">
            <li><a href="#" className="hover:text-white transition-colors">Help & Contact Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Safety Regulations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Refund & Freeze Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Guidelines</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-sans text-neutral-500">
        <p>© 2026 Cult.fit. Fully custom high-fidelity fitness clone. Built with premium design standards.</p>
        <div className="flex items-center gap-3">
          <span>🇺🇸 Los Angeles Studio Hub</span>
          <span>•</span>
          <span>⚡ Be Better Every Day</span>
        </div>
      </div>
    </footer>
  );
}
