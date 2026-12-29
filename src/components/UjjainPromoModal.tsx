import React, { useState } from 'react';
import { X, User, Phone, Users, Flame, Plane, Building2, UserCheck, MessageCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../data/config';
import { sendLeadToTeleCRM } from '../api/telecrm.js';
import { trackLead } from '../utils/pixel';

interface UjjainPromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
}

export const UjjainPromoModal: React.FC<UjjainPromoModalProps> = ({
  isOpen,
  onClose,
  onSubmitted
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [seats, setSeats] = useState('2');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (!isOpen) return null;

  const buildWhatsAppLink = (guestName: string, guestPhone: string, guestCount: string) => {
    const number = siteConfig.whatsappNumber || '919187711649';
    const msg = [
      'Namaste Sai Samarth Tours 🙏',
      '',
      'I want to book the *2 Night / 3 Days Indore • Ujjain Package (₹32,999/- per person)*:',
      `👤 *Name:* ${guestName.trim()}`,
      `📞 *Phone:* ${guestPhone.trim()}`,
      `👥 *How Many Members:* ${guestCount.trim() || '1'}`,
      '✈️ *Departure:* Bangalore ➔ Indore Flight',
      '🛕 *Darshan:* Mahakaleshwar & Omkareshwar Jyotirlinga',
      '',
      'Please confirm seat availability and share booking details.'
    ].join('\n');
    return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppLink(name, phone, seats);
    setWhatsappUrl(url);
    setSubmitted(true);
    onSubmitted?.();

    window.open(url, '_blank', 'noopener,noreferrer');

    try {
      await sendLeadToTeleCRM({
        name: name.trim() || 'Traveler',
        phone: phone.trim(),
        message: `2N/3D Indore Ujjain Package (₹32,999/-) | Members: ${seats || '1'}`
      });
    } catch {
      // Non-blocking TeleCRM sync
    }

    trackLead({
      content_name: 'Indore Ujjain 2N/3D Promo (₹32,999)'
    });

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#EA580C', '#114088']
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ujjain-promo-title"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200">
        {/* Top Promotional Banner */}
        <div className="bg-gradient-to-br from-[#0B1E3F] via-[#114088] to-[#0A1A36] text-white p-5 sm:p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md mb-2.5 animate-pulse">
            <Flame className="w-3.5 h-3.5 text-amber-200" />
            <span>Limited Seats Available</span>
          </div>

          <h2 id="ujjain-promo-title" className="text-xl sm:text-2xl font-extrabold font-serif leading-tight">
            2 Night / 3 Days Indore • Ujjain Package
          </h2>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#F59E0B]">₹32,999/-</span>
            <span className="text-xs font-semibold text-amber-100 uppercase tracking-wide">Per Person</span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] text-gray-200 font-semibold border-t border-white/15 pt-3">
            <span className="flex items-center gap-1">
              <Plane className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              BLR Flight
            </span>
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              Hotel & Meals
            </span>
            <span className="flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              Tour Manager
            </span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-6 bg-[#FBF9F5]">
          {submitted ? (
            <div className="text-center py-4 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-[#0B1E3F]">Redirecting to WhatsApp...</h3>
              <p className="text-xs text-gray-600">
                Your Indore • Ujjain Package booking request for <strong>{seats}</strong> {Number(seats) === 1 ? 'member' : 'members'} is ready.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm py-3 rounded-xl shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Details on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#0B1E3F] mb-1">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#114088]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1E3F] mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    minLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter 10-digit mobile / WhatsApp number"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#114088]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1E3F] mb-1">
                  How Many Members / Seats *
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    required
                    min={1}
                    max={50}
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    placeholder="Number of travelers"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#114088]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold text-sm py-3 rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Now</span>
              </button>

              <p className="text-[11px] text-center text-gray-500">
                Mahakaleshwar & Omkareshwar Jyotirlinga Darshan • Call +91 91877 11649
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
