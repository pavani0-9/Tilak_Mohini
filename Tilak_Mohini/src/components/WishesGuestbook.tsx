import React, { useState, useEffect } from 'react';
import { Heart, Send, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Blessing } from '../types';
import { INITIAL_BLESSINGS } from '../data/weddingData';

export const WishesGuestbook: React.FC = () => {
  const [blessings, setBlessings] = useState<Blessing[]>(() => {
    try {
      const saved = localStorage.getItem('tilak_mohini_blessings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return INITIAL_BLESSINGS;
  });

  const [name, setName] = useState('');
  const [relationOrCity, setRelationOrCity] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTag, setSelectedTag] = useState('🪷 Mangalashasanam');
  const [submitted, setSubmitted] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('tilak_mohini_blessings', JSON.stringify(blessings));
    } catch (e) {
      // ignore
    }
  }, [blessings]);

  const handleLike = (id: string) => {
    if (likedIds[id]) return; // already liked
    setLikedIds(prev => ({ ...prev, [id]: true }));
    setBlessings(prev =>
      prev.map(b => (b.id === id ? { ...b, likes: b.likes + 1 } : b))
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');
    const body = new URLSearchParams({
      'form-name': 'blessing',
      name: name.trim(),
      relationOrCity: relationOrCity.trim() || 'Well-wisher',
      tag: selectedTag,
      message: message.trim(),
      'bot-field': ''
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });

      if (!response.ok) {
        throw new Error(`Netlify rejected the blessing with status ${response.status}.`);
      }

      const newBlessing: Blessing = {
        id: `blessing-${Date.now()}`,
        name: name.trim(),
        relationOrCity: relationOrCity.trim() || 'Well-wisher',
        message: message.trim(),
        tag: selectedTag,
        timestamp: 'Just now',
        likes: 1
      };

      setBlessings(prev => [newBlessing, ...prev]);
      setName('');
      setRelationOrCity('');
      setMessage('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error('Blessing submission failed.', error);
      setSubmitError('We could not submit your blessing. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tagOptions = [
    '🪷 Mangalashasanam',
    '💐 Best Wishes',
    '🪔 Shubh Vivah',
    '✨ Eternal Love',
    '🎊 Hearty Congratulations'
  ];

  return (
    <section id="wishes" className="py-20 bg-[#FAF6EE] border-t border-[#D4AF37]/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-royal text-xs tracking-widest uppercase text-[#AA771C] font-semibold mb-2">
            Shower Your Blessings
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#73151E] font-bold tracking-tight mb-4">
            Wishes &amp; Blessings Wall
          </h2>
          <p className="text-sm text-[#665342] leading-relaxed">
            Your heartfelt prayers and warm words are the greatest gifts for Tilak &amp; Mohini as they begin their sacred married life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form on Left (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-md">
            <h3 className="font-serif-display text-xl font-bold text-[#73151E] mb-2 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#AA771C]" />
              <span>Write a Blessing</span>
            </h3>
            <p className="text-xs text-[#735F4C] mb-6">
              Leave a loving note, sacred sloka, or congratulatory message. Your blessing will be sent privately to the couple.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Thank you! Your heartfelt blessing has been sent to the couple.</span>
              </div>
            )}

            <form
              name="blessing"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="form-name" value="blessing" />
              <input type="hidden" name="bot-field" value="" />
              <div>
                <label className="block text-xs font-royal font-semibold uppercase tracking-wider text-[#4A3B2C] mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E28]/40 focus:border-[#8B1E28]"
                />
              </div>

              <div>
                <label className="block text-xs font-royal font-semibold uppercase tracking-wider text-[#4A3B2C] mb-1.5">
                  Relation / City
                </label>
                <input
                  type="text"
                  name="relationOrCity"
                  placeholder="e.g. Groom's Cousin, Dallas / Friend, Hyderabad"
                  value={relationOrCity}
                  onChange={e => setRelationOrCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E28]/40 focus:border-[#8B1E28]"
                />
              </div>

              <div>
                <label className="block text-xs font-royal font-semibold uppercase tracking-wider text-[#4A3B2C] mb-1.5">
                  Choose Blessing Theme
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {tagOptions.map(tag => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={`px-3 py-1 text-xs rounded-full border transition-all ${
                        selectedTag === tag
                          ? 'bg-[#8B1E28] text-white border-[#8B1E28]'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-royal font-semibold uppercase tracking-wider text-[#4A3B2C] mb-1.5">
                  Your Blessing Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="May God bless Tilak & Mohini with eternal love, harmony, good health, and joyful moments together..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E28]/40 focus:border-[#8B1E28]"
                ></textarea>
              </div>

              {submitError && (
                <p role="alert" className="text-sm text-red-700">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#8B1E28] hover:bg-[#73151E] disabled:opacity-60 disabled:cursor-not-allowed text-[#FFF8E7] font-royal font-semibold text-xs tracking-widest uppercase rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Send className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{isSubmitting ? 'Submitting...' : 'Send Private Blessing'}</span>
              </button>
            </form>
          </div>

          {/* Blessings Feed on Right (7 cols) */}
          <div className="lg:col-span-7 space-y-4 max-h-[620px] overflow-y-auto pr-2">
            {blessings.map(b => (
              <div
                key={b.id}
                className="bg-white rounded-xl p-5 border border-stone-200/90 shadow-sm hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-royal font-bold text-[#73151E]">
                      {b.name}
                    </span>
                    <span className="text-[11px] text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">
                      {b.tag}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#8C6D58] mb-3">
                    {b.relationOrCity} · {b.timestamp}
                  </p>

                  <p className="text-sm text-[#4A3B2C] leading-relaxed italic">
                    "{b.message}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-stone-600 font-royal">
                    Blessing for Tilak &amp; Mohini
                  </span>

                  <button
                    onClick={() => handleLike(b.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                      likedIds[b.id]
                        ? 'text-[#8B1E28] bg-rose-50 font-bold'
                        : 'text-stone-500 hover:text-[#8B1E28] hover:bg-stone-50'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedIds[b.id] ? 'fill-current' : ''}`} />
                    <span className="font-mono tabular-nums">{b.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
