import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Download, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';
import { createGoogleCalendarUrl } from '../utils/calendar';

interface HeroProps {
  onOpenRsvp: () => void;
  onOpenCard: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRsvp, onOpenCard }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(WEDDING_DETAILS.weddingDate).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const calendarDesc = `Auspicious Sumuhurtham at ${WEDDING_DETAILS.muhurthamTime} IST (Vrishabha Lagnam). Join us to celebrate the holy matrimony of Tilak & Mohini at ${WEDDING_DETAILS.venueName}.`;
  const calendarStartDate = WEDDING_DETAILS.weddingDate;
  const calendarEndDate = new Date(new Date(calendarStartDate).getTime() + 60 * 60 * 1000).toISOString();
  const googleCalUrl = createGoogleCalendarUrl(
    'Tilak & Mohini Wedding Ceremony',
    calendarDesc,
    WEDDING_DETAILS.venueLocation,
    calendarStartDate,
    calendarEndDate
  );

  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-mandala-pattern pt-8 pb-16">
      {/* Subtle traditional corner border ornaments */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block"></div>
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block"></div>

      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Sacred Sanskrit Invocation */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 text-xs tracking-widest uppercase text-[#8C6D58]">
            <span>శ్రీరస్తు</span>
            <span aria-hidden="true">·</span>
            <span>శుభమస్తు</span>
            <span aria-hidden="true">·</span>
            <span>అవిఘ్నమస్తు</span>
          </div>
          <p className="font-serif-display text-sm md:text-base text-[#AA771C] tracking-[0.25em] uppercase font-semibold mb-3">
           మద్దిపట్ల వారి ఆహ్వానము
          </p>
          
        </div>

        {/* Hero split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Invocation & Names */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center">
            <span className="font-script text-2xl md:text-3xl text-[#9E1B32] mb-2">
              Together with our families
            </span>

            <p className="text-sm md:text-base text-[#665342] font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed mb-4">
              We cordially invite you to share our joy as we celebrate the sacred wedding ceremony of
            </p>

            <h1 className="font-royal text-4xl sm:text-5xl md:text-6xl text-[#73151E] font-bold tracking-tight mb-3">
              <span>Tilak</span>
              <span className="block sm:inline font-script text-3xl sm:text-4xl md:text-5xl text-[#AA771C] font-normal mx-3 my-1 sm:my-0">
                &amp;
              </span>
              <span>Mohini</span>
            </h1>

            {/* Clean unboxed metadata with typographic separators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-sm md:text-base font-semibold text-[#8B1E28] mb-6">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#AA771C]" />
                {WEDDING_DETAILS.displayDate}
              </span>
              <span aria-hidden="true" className="text-[#AA771C]">·</span>
              <span className="flex items-center gap-1.5 text-[#B8860B]">
                <Clock className="w-4 h-4" />
                Muhurtham: {WEDDING_DETAILS.muhurthamTime}
              </span>
            </div>

            <p className="text-sm text-[#735F4C] max-w-xl mx-auto lg:mx-0 mb-6 flex items-start justify-center lg:justify-start gap-2">
              <MapPin className="w-4 h-4 text-[#9E1B32] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#3A2A1D]">{WEDDING_DETAILS.venueName}</strong>, {WEDDING_DETAILS.venueLocation}
              </span>
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <button
                onClick={onOpenRsvp}
                className="px-6 py-3 bg-[#8B1E28] hover:bg-[#72141D] text-[#FFF8E7] font-royal font-semibold text-xs tracking-widest uppercase rounded-lg shadow-md border border-[#D4AF37]/60 transition-all hover:shadow-lg active:scale-95"
              >
                RSVP for Wedding
              </button>

              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-white hover:bg-stone-50 text-[#73151E] font-royal font-semibold text-xs tracking-widest uppercase rounded-lg border border-[#D4AF37]/60 shadow-sm transition-all hover:border-[#AA771C] flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#AA771C]" />
                Add to Calendar
              </a>

              <button
                onClick={onOpenCard}
                className="px-4 py-3 bg-[#FAF5EC] hover:bg-[#F3EAD8] text-[#5A4535] font-royal font-semibold text-xs tracking-widest uppercase rounded-lg border border-stone-200 transition-all flex items-center gap-1.5"
                title="View and download Digital Save the Date Invitation Card"
              >
                <Download className="w-3.5 h-3.5 text-[#AA771C]" />
                Digital Invite
              </button>
            </div>

            {/* Parents Mention with graceful editorial typography */}
            <div className="pt-4 border-t border-[#D4AF37]/20 text-xs text-[#7A6452] flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div>
                <span className="font-semibold text-[#8B1E28] uppercase tracking-wider block">Groom's Parents:</span>
                <span>{WEDDING_DETAILS.parents.groom}</span>
              </div>
              <div className="hidden sm:block text-[#D4AF37]">•</div>
              <div>
                <span className="font-semibold text-[#8B1E28] uppercase tracking-wider block">Bride's Parents:</span>
                <span>{WEDDING_DETAILS.parents.bride}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Couple Frame & Live Countdown */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative max-w-sm sm:max-w-md w-full aspect-[2/3] overflow-hidden rounded-t-[140px] rounded-b-2xl border-4 border-[#D4AF37] shadow-2xl mb-6">
              <img
                src="./assets/aistudio/image.png"
                alt="Tilak and Mohini together"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Countdown Floating Card with Tabular Numerals */}
            <div className="w-full max-w-sm sm:max-w-md relative z-10 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-[#D4AF37]/40 text-center">
              <div className="text-[11px] font-royal tracking-widest uppercase text-[#AA771C] font-bold mb-3 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auspicious Muhurtham Countdown</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>

              <div className="grid grid-cols-4 gap-2 text-stone-800">
                <div className="p-2 bg-[#FFFDF9] rounded-lg border border-amber-100/80">
                  <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#8B1E28] block">
                    {timeLeft.days}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-stone-500 tracking-wider">Days</span>
                </div>
                <div className="p-2 bg-[#FFFDF9] rounded-lg border border-amber-100/80">
                  <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#8B1E28] block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-stone-500 tracking-wider">Hours</span>
                </div>
                <div className="p-2 bg-[#FFFDF9] rounded-lg border border-amber-100/80">
                  <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#8B1E28] block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-stone-500 tracking-wider">Mins</span>
                </div>
                <div className="p-2 bg-[#FFFDF9] rounded-lg border border-amber-100/80">
                  <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#8B1E28] block">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-stone-500 tracking-wider">Secs</span>
                </div>
              </div>

              <p className="mt-2.5 text-[11px] text-[#7A6452] italic">
                Counting down to {WEDDING_DETAILS.muhurthamTime} on {WEDDING_DETAILS.displayDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
