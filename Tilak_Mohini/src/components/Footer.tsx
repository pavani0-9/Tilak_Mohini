import React from 'react';
import { Heart, Sparkles, MapPin, Phone, Calendar } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';

interface FooterProps {
  onOpenRsvp?: () => void;
  onOpenCard?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-[#1C0509] text-[#FFF8E7] pt-16 pb-12 border-t border-[#D4AF37]/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#D4AF37]/20">
          {/* Col 1: Wordmark & Family Invitation */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-royal text-2xl font-bold text-[#F3E5AB] tracking-wide">
              Tilak &amp; Mohini
            </h3>
            <p className="font-serif-display italic text-sm text-[#FCECD1]/80 leading-relaxed max-w-sm">
              "Two lives, two hearts, joined together in friendship, united forever in sacred marriage."
            </p>
            <p className="text-xs text-[#E5D2BA]/70">
              We look forward to welcoming you and your family to celebrate the auspicious Sumuhurtham on {WEDDING_DETAILS.displayDate} at {WEDDING_DETAILS.muhurthamTime}.
            </p>
          </div>

          {/* Col 2: Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-royal text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#E5D2BA]/80">
              <li>
                <a href="#hero" className="hover:text-[#F3E5AB] transition-colors">Wedding Invitation</a>
              </li>
              <li>
                <a href="#couple" className="hover:text-[#F3E5AB] transition-colors">The Groom &amp; Bride</a>
              </li>
              <li>
                <a href="#muhurtham" className="hover:text-[#F3E5AB] transition-colors">Auspicious 8:34 PM Muhurtham</a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#F3E5AB] transition-colors">Ceremony Schedule</a>
              </li>
              <li>
                <a href="#venue" className="hover:text-[#F3E5AB] transition-colors">Venue &amp; Location Guide</a>
              </li>
              <li>
                <a href="#wishes" className="hover:text-[#F3E5AB] transition-colors">Blessings Wall</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Ceremony Times */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-royal text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Important Timings
            </h4>
            <div className="text-xs space-y-2 text-[#E5D2BA]/80">
              <p>
                <strong className="text-white">Sumuhurtham:</strong> {WEDDING_DETAILS.displayDate} · {WEDDING_DETAILS.muhurthamTime}
              </p>
              <p>
                <strong className="text-white">Venue:</strong> {WEDDING_DETAILS.venueName}
              </p>
              <p>
                <strong className="text-white">Helpline:</strong> {WEDDING_DETAILS.contactPhone}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom quiet credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A68F7B]">
          <p>
            || శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు ||
          </p>
          <p className="flex items-center gap-1.5">
            Crafted with love for the wedding of Tilak &amp; Mohini
          </p>
          <p>
            {WEDDING_DETAILS.displayDate}
          </p>
        </div>
      </div>
    </footer>
  );
};
