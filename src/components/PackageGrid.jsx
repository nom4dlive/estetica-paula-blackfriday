import React, { useState } from 'react';
import { PACKAGES } from '../data/packages';
import PackageCard from './PackageCard';
import { Sparkles, Layers } from 'lucide-react';

export default function PackageGrid({ selectedPackage, onSelectPackage }) {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = [
    { label: 'Todos', count: PACKAGES.length },
    { label: 'Laser Subdérmico', count: PACKAGES.filter((p) => p.category === 'Laser Subdérmico').length },
    { label: 'Corporal', count: PACKAGES.filter((p) => p.category === 'Corporal').length },
    { label: 'Facial', count: PACKAGES.filter((p) => p.category === 'Facial').length },
  ];

  const filteredPackages = activeCategory === 'Todos'
    ? PACKAGES
    : PACKAGES.filter((p) => p.category === activeCategory);

  return (
    <section id="pacotes" className="py-12 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#FFDF73] text-xs font-semibold border border-[#D4AF37]/35 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>ETAPA 1: ESCOLHA SEU PACOTE VIP</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white">
          As 11 Ofertas Exclusivas da Black Estética VIP
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Condições especiais com mais de 50% de desconto no Pix ou em até 10x no cartão. Clique na oferta desejada para personalizar e assinar digitalmente seu termo com <strong className="text-white">90 dias de validade</strong>.
        </p>

        {/* Category Tabs with Badges */}
        <div className="flex items-center justify-center gap-2 pt-4 flex-wrap">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer tap-luxury flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFDF73] to-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/25 font-bold'
                    : 'bg-[#0A0D16] text-slate-300 hover:text-white border border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-black/20 text-black font-extrabold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of packages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            isSelected={selectedPackage?.id === pkg.id}
            onSelect={onSelectPackage}
          />
        ))}
      </div>
    </section>
  );
}
