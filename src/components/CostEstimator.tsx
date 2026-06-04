import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Calculator, Hammer, ShieldAlert, ArrowRight, Table, Landmark } from "lucide-react";
import { COST_ESTIMATOR_ROOMS } from "../data";

interface CostEstimatorProps {
  onInitiateInquiry?: (briefSummary: string) => void;
}

export default function CostEstimator({ onInitiateInquiry }: CostEstimatorProps) {
  const [selectedRoom, setSelectedRoom] = useState<"living" | "bedroom" | "kitchen">("living");
  const [tier, setTier] = useState<"premium" | "elite" | "luxury">("elite");
  const [areaSqFt, setAreaSqFt] = useState<number>(350);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const roomDetails = COST_ESTIMATOR_ROOMS[selectedRoom];

  // Initialize toggles when room changes
  React.useEffect(() => {
    setSelectedItems(roomDetails.items.map((it) => it.name));
    setAreaSqFt(roomDetails.baseArea);
  }, [selectedRoom]);

  const toggleItem = (name: string) => {
    if (selectedItems.includes(name)) {
      setSelectedItems(selectedItems.filter((i) => i !== name));
    } else {
      setSelectedItems([...selectedItems, name]);
    }
  };

  // Live Math calculations
  const estimatesBreakdown = useMemo(() => {
    return roomDetails.items.map((item) => {
      let unitCost = item[tier];
      let total = 0;
      let isSqFtRate = unitCost < 1000; // Anything below 1000 is calculated per sq ft

      if (isSqFtRate) {
        total = unitCost * areaSqFt;
      } else {
        // Lump sum base rate adjusted minorly by size multiplier
        const ratio = areaSqFt / roomDetails.baseArea;
        // Dampen the change so size doesn't double linear cost
        const scalability = 1 + (ratio - 1) * 0.45;
        total = Math.round(unitCost * scalability);
      }

      const active = selectedItems.includes(item.name);

      return {
        ...item,
        isSqFtRate,
        rate: unitCost,
        itemTotal: active ? total : 0,
        active,
      };
    });
  }, [selectedRoom, tier, areaSqFt, selectedItems, roomDetails]);

  const grandTotal = useMemo(() => {
    return estimatesBreakdown.reduce((sum, item) => sum + item.itemTotal, 0);
  }, [estimatesBreakdown]);

  const handleInquiryForward = () => {
    if (onInitiateInquiry) {
      const summary = `Estimated Grand Total: ₹ ${grandTotal.toLocaleString("en-IN")} (Atelier ${tier.toUpperCase()} finish, for a Custom ${roomDetails.name} measuring ${areaSqFt} Sq.Ft. Selected elements include: ${selectedItems.join(", ")}).`;
      onInitiateInquiry(summary);
    }
  };

  return (
    <div id="cost-estimator-module" className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-100 dark:border-stone-900 pb-6 mb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" /> Luxury Pricing Index
          </span>
          <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100 mt-1">Cost Estimator Calculator</h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
            Dynamic estimates based on genuine premium timber, curated stone, and global architectural hardware levels.
          </p>
        </div>

        <div className="flex bg-stone-100 dark:bg-stone-900 p-1 rounded-xl">
          {(["living", "bedroom", "kitchen"] as const).map((room) => (
            <button
              key={room}
              onClick={() => setSelectedRoom(room)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-widest uppercase transition-all ${
                selectedRoom === room
                  ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-sm font-semibold"
                  : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
              }`}
              id={`room-selector-${room}`}
            >
              {room}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input panel */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-mono" htmlFor="area-slider">
                Dimensions ({areaSqFt} Sq.Ft)
              </label>
              <span className="text-xs font-mono font-semibold text-stone-400">
                Range: {Math.round(roomDetails.baseArea * 0.5)} - {Math.round(roomDetails.baseArea * 2.5)}
              </span>
            </div>
            <input
              type="range"
              id="area-slider"
              min={Math.round(roomDetails.baseArea * 0.5)}
              max={Math.round(roomDetails.baseArea * 2.5)}
              step="10"
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value))}
              className="w-full accent-[#C5A059] bg-stone-100 dark:bg-stone-900 rounded-lg appearance-none h-1.5 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
              <span>Compact Space Area</span>
              <span>Expansive Grand Layout</span>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3 font-mono">
              Finishing Craft Tier
            </label>
            <div className="grid grid-cols-3 gap-2" id="tier-selection-buttons">
              {(["premium", "elite", "luxury"] as const).map((t) => {
                const isSelected = tier === t;
                const configDescription = {
                  premium: "Matured Indian Teak, Soft-Close hardware, standard LED bays.",
                  elite: "Imported textured veneers, Diana Marble bases, integrated dimmers.",
                  luxury: "Bespoke Rosewood designs, Calacatta Oro, full touchless motorization."
                }[t];

                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all relative overflow-hidden ${
                      isSelected
                        ? "border-[#C5A059] bg-amber-500/5 dark:bg-amber-500/10 text-stone-900 dark:text-white"
                        : "border-stone-200 dark:border-stone-850 bg-white dark:bg-stone-950 text-stone-500 hover:border-stone-300 dark:hover:border-stone-800"
                    }`}
                    id={`tier-card-${t}`}
                  >
                    <div>
                      <p className={`text-xs font-mono uppercase tracking-widest font-bold ${isSelected ? "text-[#C5A059]" : "text-stone-400"}`}>
                        {t}
                      </p>
                      <p className="text-[9px] text-stone-500 dark:text-[#bebebe] mt-2 line-clamp-2 leading-relaxed">
                        {configDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3 font-mono">
              Toggle Aspect Breakdowns
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar" id="aspects-check-container">
              {roomDetails.items.map((item) => {
                const isActive = selectedItems.includes(item.name);
                return (
                  <label
                    key={item.name}
                    className={`flex items-center gap-3 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      isActive
                        ? "border-[#C5A059]/30 bg-stone-50 dark:bg-stone-900 text-stone-950 dark:text-stone-50"
                        : "border-stone-100 dark:border-stone-900 bg-transparent text-stone-400"
                    }`}
                    id={`label-aspect-${item.name.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={() => toggleItem(item.name)}
                      className="rounded border-stone-300 text-[#C5A059] focus:ring-[#C5A059] w-3.5 h-3.5"
                    />
                    <span>{item.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Output panel / Receipt ledger */}
        <div className="lg:col-span-7 bg-stone-50 dark:bg-stone-900/40 rounded-xl p-5 border border-stone-150 dark:border-stone-900 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 border-b border-stone-100 dark:border-stone-900 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-400">Atelier Calculation Ledger</span>
              <span className="font-mono text-xs text-[#C5A059] uppercase tracking-widest">{selectedRoom} / {tier}</span>
            </div>

            <div className="space-y-4" id="ledger-itemized-list">
              {estimatesBreakdown.map((item) => (
                <div
                  key={item.name}
                  className={`flex justify-between gap-4 transition-opacity duration-200 ${
                    item.active ? "opacity-100" : "opacity-35 line-through"
                  }`}
                  id={`ledger-row-${item.name.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <div className="text-xs">
                    <p className="font-medium text-stone-800 dark:text-stone-200">{item.name}</p>
                    <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                      {item.isSqFtRate 
                        ? `₹ ${item.rate.toLocaleString("en-IN")} / Sq.Ft × ${areaSqFt} Sq.Ft` 
                        : `Lump Sum (Sized scalable value)`}
                    </p>
                  </div>
                  <p className="text-xs font-mono font-bold text-stone-800 dark:text-stone-200 shrink-0">
                    {item.itemTotal > 0 ? `₹ ${item.itemTotal.toLocaleString("en-IN")}` : "Excluded"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-dashed border-stone-250 dark:border-stone-800 mt-6 pt-5" id="ledger-footer-panel">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">Atelier ESTIMATED BUDGET</p>
                <p className="text-xs text-stone-500">Includes expert sourcing & Turnkey execution</p>
              </div>
              <p className="text-2xl md:text-3xl font-serif text-[#C5A059] font-bold" id="calculated-grand-total">
                ₹ {grandTotal.toLocaleString("en-IN")}
                <span className="text-[10px] text-stone-500 font-sans block text-right font-normal mt-0.5">Estimated (Excl. GST)</span>
              </p>
            </div>

            <div className="bg-stone-100 dark:bg-stone-900 rounded-lg p-3 text-[10px] text-stone-500 flex gap-2.5 items-start mb-4">
              <ShieldAlert className="w-4 h-4 shrink-0 text-amber-500" />
              <p className="leading-relaxed">
                Prices correspond to authentic raw materials. Our estimators conform close to ±8% accuracy within Vijay Nagar galleries based on Mysore material procurement index indexes.
              </p>
            </div>

            <button
               onClick={handleInquiryForward}
               className="w-full bg-stone-900 text-stone-50 dark:bg-white dark:text-stone-950 font-mono tracking-widest text-xs uppercase font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#C5A059] hover:text-white dark:hover:bg-[#C5A059] dark:hover:text-white transition-all duration-300 shadow"
               id="carry-forward-estimator-btn"
            >
              Configure AI Room Brief with standard parameters <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
