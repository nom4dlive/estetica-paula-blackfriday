import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';
import { CLINIC_PHONE } from '../utils/whatsapp';
import PaulaLogo from './brand/PaulaLogo';
import paulaAvatar from '../assets/paula_avatar.jpg';

export default function Header({ onSelectPackageClick }) {
  return (
    <header className="sticky top-0 z-50 bg-[#07090E]/95 backdrop-blur-md border-b border-[#D4AF37]/25 transition-luxury">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#7F1D1D] text-white py-1 px-4 text-center text-[11px] sm:text-xs font-semibold tracking-wider shadow-sm flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <span>BLACK FRIDAY VIP • Prorrogada até 07/12 com Condições Exclusivas</span>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-2 overflow-hidden">
        {/* Brand Lockup */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Dra. Paula Circular Portrait - Hidden on mobile (<sm) for clean minimal header */}
          <div className="hidden sm:block w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#D4AF37] overflow-hidden bg-slate-900 shadow-md shadow-[#D4AF37]/20 shrink-0">
            <img
              src={paulaAvatar}
              alt="Dra. Paula Feliciano"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Official Vector Logo Component */}
          <PaulaLogo.Horizontal
            className="h-9 sm:h-11 min-w-0"
            textColor="text-white"
            goldColor="#D4AF37"
            showCredentials={true}
          />
        </div>

        {/* Action Buttons with Motion-UI Tap Physics */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={onSelectPackageClick}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-[#FFDF73] transition-colors tap-luxury cursor-pointer"
          >
            Ver Pacotes
          </button>
          
          <a
            href={`https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent('Olá, Dra. Paula Feliciano! Gostaria de garantir minha condição VIP Black Friday 2026.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#10B981] hover:bg-emerald-600 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-emerald-950/40 tap-luxury transition-luxury shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp VIP</span>
            <span className="sm:hidden text-[11px] font-bold">VIP</span>
          </a>
        </div>
      </div>
    </header>
  );
}
