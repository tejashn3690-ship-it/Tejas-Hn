import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Check, Sparkle, Tag, Info } from "lucide-react";
import { MATERIALS_DATABASE } from "../data";
import { Material } from "../types";

export default function MaterialSelector() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "woods" | "marbles" | "metals" | "textiles">("all");
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(MATERIALS_DATABASE[0]);

  const categories = [
    { label: "All Slabs", value: "all" },
    { label: "Matured Woods", value: "woods" },
    { label: "Veined Marbles", value: "marbles" },
    { label: "Aesthetic Metals", value: "metals" },
    { label: "Linen Textiles", value: "textiles" },
  ] as const;

  const filteredMaterials = useMemo(() => {
    if (selectedCategory === "all") return MATERIALS_DATABASE;
    return MATERIALS_DATABASE.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  // Dynamic compatibility recommender
  const recommendedHarmonies = useMemo(() => {
    if (!selectedMaterial) return [];
    
    // Hardcoded highly curated luxury recommendations
    switch (selectedMaterial.category) {
      case "woods":
        return MATERIALS_DATABASE.filter((m) => m.category === "marbles" || m.category === "metals");
      case "marbles":
        return MATERIALS_DATABASE.filter((m) => m.category === "woods" || m.category === "metals");
      case "metals":
        return MATERIALS_DATABASE.filter((m) => m.category === "woods" || m.category === "textiles");
      case "textiles":
        return MATERIALS_DATABASE.filter((m) => m.category === "woods" || m.category === "marbles");
      default:
        return [];
    }
  }, [selectedMaterial]);

  return (
    <div id="material-selector-module" className="bg-stone-50 dark:bg-stone-900/40 rounded-2xl p-6 md:p-8 border border-stone-200 dark:border-stone-850">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium">Sourcing Library</span>
          <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-50 mt-1">Material Selection Gallery</h3>
          <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
            Explore authentic logs, imported slabs, and custom anodized trims selected by our designers. Click any swatch to reveal spatial compatibility and profile properties.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-stone-100 dark:bg-stone-950 p-1 rounded-xl">
          {categories.map((cat) => (
            <button
               key={cat.value}
               onClick={() => setSelectedCategory(cat.value)}
               className={`px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-mono uppercase tracking-wider transition-all ${
                 selectedCategory === cat.value
                   ? "bg-[#C5A059] text-white font-semibold"
                   : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
               }`}
               id={`cat-swatch-${cat.value}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Swatch grid selection */}
        <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-4" id="swatch-grid-items">
          <AnimatePresence mode="popLayout">
            {filteredMaterials.map((mat) => {
              const isSelected = selectedMaterial?.id === mat.id;
              return (
                <motion.button
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={mat.id}
                  onClick={() => setSelectedMaterial(mat)}
                  className={`group rounded-xl border p-2 text-left bg-white dark:bg-stone-950 flex flex-col justify-between overflow-hidden relative transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#C5A059] ring-1 ring-[#C5A059] shadow-md"
                      : "border-stone-200 dark:border-stone-850 hover:border-stone-300 dark:hover:border-stone-800 hover:shadow-xs"
                  }`}
                  id={`mat-btn-${mat.id}`}
                >
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-900 mb-2">
                    <img
                      src={mat.image || "/placeholder.jpg"}
                      alt={mat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-1 right-2 text-[8px] font-mono font-medium tracking-widest uppercase py-0.5 px-1.5 rounded bg-stone-950/70 text-[#C5A059]">
                      {mat.priceLevel}
                    </span>
                  </div>

                  <div className="px-1 py-1">
                    <span className="text-[8px] uppercase tracking-wider text-stone-400 font-mono">
                      {mat.category}
                    </span>
                    <h4 className="text-xs font-semibold text-stone-800 dark:text-stone-250 truncate mt-0.5" title={mat.name}>
                      {mat.name}
                    </h4>
                  </div>

                  {isSelected && (
                    <div className="absolute bottom-2 right-2 bg-[#C5A059] text-white p-0.5 rounded-full" id={`active-check-${mat.id}`}>
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Selected material description desk */}
        <div className="lg:col-span-5 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-xl p-5 md:p-6 flex flex-col justify-between" id="material-descriptor-box">
          {selectedMaterial ? (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A059] bg-amber-500/5 dark:bg-amber-500/10 py-1 px-2 rounded">
                  {selectedMaterial.category} swatches
                </span>
                <h4 className="text-xl font-serif text-stone-900 dark:text-stone-100 mt-2 font-light">
                  {selectedMaterial.name}
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
                  {selectedMaterial.description}
                </p>
              </div>

              <div className="border-t border-stone-100 dark:border-stone-900 pt-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-2">Properties & Strengths</span>
                <div className="space-y-2">
                  {selectedMaterial.properties.map((prop, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                      <Sparkle className="w-3.5 h-3.5 mt-0.5 text-[#C5A059]" />
                      <span>{prop}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-100 dark:border-stone-900 pt-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-2">Design Harmony Matches</span>
                <div className="flex gap-2">
                  {recommendedHarmonies.slice(0, 2).map((harm) => (
                    <div key={harm.id} className="flex-1 bg-stone-50 dark:bg-stone-900/50 rounded-lg p-2 border border-stone-150 dark:border-stone-900 flex items-center gap-2.5">
                      <img src={harm.image} className="w-8 h-8 rounded object-cover shrink-0" alt="match" referrerPolicy="no-referrer" />
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-stone-700 dark:text-stone-300 truncate">{harm.name}</p>
                        <p className="text-[8px] font-mono text-[#C5A059] uppercase tracking-wider">{harm.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-stone-400">
              <Info className="w-8 h-8 mx-auto stroke-[1] mb-2 text-stone-350" />
              <p className="text-xs">Select any swatch to reveal material specifications and coordinate harmony matching guides.</p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-900 flex justify-between items-center text-[10px] text-stone-450 font-mono">
            <span>Procurement Tier: {selectedMaterial?.priceLevel}</span>
            <button
               onClick={() => {
                 const element = document.getElementById("booking-container");
                 if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                 }
               }}
               className="hover:text-[#C5A059] transition-colors font-semibold uppercase tracking-wider flex items-center gap-1"
               id="request-physical-sample-btn"
            >
              Request Sample swatches <Tag className="w-3 h-3 text-[#C5A059]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
