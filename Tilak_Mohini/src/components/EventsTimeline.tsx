import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Music, Flame, HeartHandshake, Crown, ExternalLink } from 'lucide-react';
import { WEDDING_EVENTS, WEDDING_DETAILS } from '../data/weddingData';
import { WeddingEvent } from '../types';
import { createGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

export const EventsTimeline: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('all');

  const filteredEvents = WEDDING_EVENTS.filter(evt => {
    if (selectedDay === 'all') return true;
    return evt.date === selectedDay;
  });

  const getEventIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Music': return <Music className="w-5 h-5" />;
      case 'Flame': return <Flame className="w-5 h-5" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5" />;
      case 'Crown': return <Crown className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const handleAddEventToCalendar = (evt: WeddingEvent) => {
    const timeParts = evt.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!timeParts) return;

    const hour = Number(timeParts[1]) % 12 + (timeParts[3].toUpperCase() === 'PM' ? 12 : 0);
    const startTime = `${evt.date}T${String(hour).padStart(2, '0')}:${timeParts[2]}:00+05:30`;
    const endTime = new Date(new Date(startTime).getTime() + 2 * 60 * 60 * 1000).toISOString();

    const url = createGoogleCalendarUrl(
      `Tilak & Mohini: ${evt.title}`,
      `${evt.description}\nVenue: ${evt.venue}, ${evt.address}${evt.mapsUrl ? `\nDirections: ${evt.mapsUrl}` : ''}\nAttire: ${evt.attire}`,
      `${evt.venue}, ${evt.address}`,
      startTime,
      endTime
    );

    window.open(url, '_blank');
  };

  return (
    <section id="events" className="py-20 bg-[#FFFDF9] border-t border-[#D4AF37]/20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-royal text-xs tracking-widest uppercase text-[#AA771C] font-semibold mb-2">
            Ceremonial Itinerary
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#73151E] font-bold tracking-tight mb-4">
            Wedding Events &amp; Celebrations
          </h2>
          <p className="text-sm text-[#665342] leading-relaxed">
            Every moment is steeped in joy, sacred chants, music, and love. We request your gracious presence at each ceremony.
          </p>
        </div>

        {/* Day Filter Segmented Controls */}
        <div className="flex items-center justify-center gap-2 p-1.5 bg-stone-100/80 rounded-xl max-w-md mx-auto mb-12 border border-stone-200">
          <button
            onClick={() => setSelectedDay('all')}
            className={`px-4 py-2 text-xs font-royal font-semibold tracking-wider rounded-lg transition-all ${
              selectedDay === 'all'
                ? 'bg-[#8B1E28] text-[#FFF8E7] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All Days
          </button>
          <button
            onClick={() => setSelectedDay('2026-12-09')}
            className={`px-3 py-2 text-xs font-royal font-semibold tracking-wider rounded-lg transition-all ${
              selectedDay === '2026-12-09'
                ? 'bg-[#8B1E28] text-[#FFF8E7] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            09 Dec (Haldi)
          </button>
          <button
            onClick={() => setSelectedDay('2026-12-10')}
            className={`px-3 py-2 text-xs font-royal font-semibold tracking-wider rounded-lg transition-all ${
              selectedDay === '2026-12-10'
                ? 'bg-[#8B1E28] text-[#FFF8E7] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            10 Dec (Wedding)
          </button>
          <button
            onClick={() => setSelectedDay('2026-12-12')}
            className={`px-3 py-2 text-xs font-royal font-semibold tracking-wider rounded-lg transition-all ${
              selectedDay === '2026-12-12'
                ? 'bg-[#8B1E28] text-[#FFF8E7] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            12 Dec (Reception)
          </button>
        </div>

        {/* Events Cards */}
        <div className="space-y-6">
          {filteredEvents.map((evt, idx) => (
            <div
              key={evt.id}
              className={`rounded-2xl p-6 sm:p-8 transition-all border ${
                evt.isMuhurtham || evt.mustAttend
                  ? 'bg-gradient-to-br from-[#FFF8EE] to-[#FFF1DE] border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/50'
                  : 'bg-white border-stone-200/90 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                {/* Left side: Icon, Telugu Title, Name & Details */}
                <div className="flex items-start gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-white"
                    style={{ backgroundColor: evt.attireColorHint }}
                  >
                    {getEventIcon(evt.iconName)}
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif-display text-xs text-[#AA771C] font-semibold">
                        {evt.teluguTitle}
                      </span>
                      {evt.isMuhurtham && (
                        <span className="text-[10px] uppercase font-royal font-bold bg-[#8B1E28] text-[#FFF8E7] px-2.5 py-0.5 rounded-full tracking-wider">
                          Main Muhurtham
                        </span>
                      )}
                      {evt.mustAttend && (
                        <span className="text-[10px] uppercase font-royal font-bold bg-[#D4AF37] text-[#2A080E] px-2.5 py-1 rounded-full tracking-wider border border-[#AA771C]">
                          Everyone is Requested to Attend
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#73151E]">
                      {evt.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C4D3C] font-medium">
                      <span className="flex items-center gap-1.5 font-semibold text-[#8B1E28]">
                        <Calendar className="w-3.5 h-3.5" />
                        {evt.displayDate}
                      </span>
                      <span aria-hidden="true" className="text-stone-300">·</span>
                      <span className="flex items-center gap-1.5 font-semibold text-[#AA771C]">
                        <Clock className="w-3.5 h-3.5" />
                        {evt.time}
                      </span>
                    </div>

                    {evt.muhurthamTime && (
                      <p className="text-xs font-royal font-bold text-[#991B1B] bg-amber-50 inline-block px-2.5 py-1 rounded border border-amber-200">
                        ✨ Exact Sumuhurtham: {evt.muhurthamTime}
                      </p>
                    )}

                    <p className="text-sm text-[#4A3B2C] leading-relaxed pt-1">
                      {evt.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                      <span className="flex items-center gap-1 text-[#665342]">
                        <MapPin className="w-3.5 h-3.5 text-[#8B1E28]" />
                        <span><strong>Venue:</strong> {evt.venue}</span>
                      </span>

                      <span className="flex items-center gap-1.5 text-[#665342]">
                        <span
                          className="w-3 h-3 rounded-full border border-stone-300 shrink-0"
                          style={{ backgroundColor: evt.attireColorHint }}
                        />
                        <span><strong>Attire:</strong> {evt.attire}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right side: Calendar Actions */}
                <div className="flex flex-row md:flex-col items-center md:items-end gap-2.5 shrink-0 pt-2 md:pt-0">
                  <button
                    onClick={() => handleAddEventToCalendar(evt)}
                    className="w-full md:w-auto px-4 py-2 text-xs font-royal font-semibold tracking-wider uppercase text-[#73151E] bg-[#FFF8EE] hover:bg-[#FCECD1] rounded-lg border border-[#D4AF37]/50 shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#AA771C]" />
                    <span>Add to Google Cal</span>
                  </button>
                  {evt.mapsUrl && (
                    <a
                      href={evt.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full md:w-auto px-4 py-2 text-xs font-royal font-semibold tracking-wider uppercase text-[#4A3B2C] bg-white hover:bg-stone-50 rounded-lg border border-stone-200 shadow-sm transition-all flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#8B1E28]" />
                      <span>Directions</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
