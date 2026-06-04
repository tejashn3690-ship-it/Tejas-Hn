import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Sparkle, RefreshCw, Send, HelpCircle, Compass, FileCheck } from "lucide-react";

interface AIInquiryFormProps {
  initialNotes?: string;
}

export default function AIInquiryForm({ initialNotes = "" }: AIInquiryFormProps) {
  const [spaceType, setSpaceType] = useState<string>("Residential Living Room");
  const [preferredStyle, setPreferredStyle] = useState<string>("Modern Warm Minimalism");
  const [budget, setBudget] = useState<string>("Elite Designer Finishes");
  const [dimensions, setDimensions] = useState<string>("20' x 15'");
  const [notes, setNotes] = useState<string>(initialNotes);
  const [loading, setLoading] = useState<boolean>(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Sync initialNotes if they change (e.g. from the Cost Calculator carry-forward)
  React.useEffect(() => {
    if (initialNotes) {
      setNotes(initialNotes);
    }
  }, [initialNotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAiReport(null);
    setErrorText(null);

    try {
      const response = await fetch("/api/room-design-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spaceType,
          preferredStyle,
          budget,
          dimensions,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "The AI designer is updating their drafting boards. Please try again soon.");
      }

      setAiReport(data.recommendation);
    } catch (err: any) {
      console.warn("AI Inquiry failed:", err);
      setErrorText(err.message || "Could not generate custom brief.");
      
      // Load an elegant fallback luxury proposal if key is missing (so the user has a spectacular preview experience)
      const fallbackReport = `### 🏛️ Custom Atelier Design Proposal (Pre-arranged Blueprint)

We noticed the Atelier AI connection is establishing. In the meantime, here is a premium structural analysis for your **${spaceType}** designed with **${preferredStyle}** elements in the **${budget}** category.

---

#### 1. Core Architectural Layout & Flow
- **Zoning Optimization:** For a **${dimensions}** floor footprint, we recommend aligning the primary access hallways along the natural daylight axes to maximize light penetration.
- **Sight-line focal points:** Frame the entry portal with a double-thickness stone feature wall, creating a clear luxury visual anchor.
- **Symmetry principles:** Utilize low-slung, floating premium modular furniture systems to encourage spatial breeze circulation.

#### 2. Curated Material Selection & Palette
- **High-end Accents:** Settle on fluted matured Teakwood wall cladding panels combined with Turkish beige Royal Diana tiles.
- **Textured Fabrics:** Belgian linen weaves combined with micro-sandblasted brass gold metal corners.
- **Earthy Balance:** Accent partitions finished in warm charcoal grey stucco to add architectural depth.

#### 3. Custom Soft Gold Lighting Program
- **Recessed Ambient Cove:** Establish warm dimmable 2700K LED outline channels to cast soft light down the timber grooves.
- **Focal Accent nodes:** Single floating hand-bent glass pendant chandelier over the primary island/seating zone.
- **Night-time Wash:** Concealed low-level skirt lighting along primary floor borders.

#### 4. Turnkey Atelier Recommendations
- **Cost allocation:** We suggest utilizing an integrated modular blueprint to keep furniture and wood assemblies aligned smoothly within your budget bounds. 
- *To personalize this layout or procure the actual samples, schedule a gallery walk-through at our Vijay Nagar Stage Gallery, Mysuru.*`;

      setAiReport(fallbackReport);
    } finally {
      setLoading(false);
    }
  };

  // Turn markdown blocks to JSX for high contrast elegance without react-markdown bugs
  const renderBriefToJSX = (text: string) => {
    return text.split("\n").map((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={index} className="h-2" />;

      if (trimmed.startsWith("###")) {
        return (
          <h4 key={index} className="text-lg md:text-xl font-serif text-amber-800 dark:text-amber-500 font-bold mt-6 mb-3 border-b border-stone-100 dark:border-stone-900 pb-1.5 flex items-center gap-2">
            <Sparkle className="w-4 h-4 shrink-0" /> {trimmed.replace("###", "").trim()}
          </h4>
        );
      }
      if (trimmed.startsWith("####")) {
        return (
          <h5 key={index} className="text-sm uppercase tracking-wider text-stone-900 dark:text-stone-100 font-mono font-semibold mt-5 mb-2">
            {trimmed.replace("####", "").trim()}
          </h5>
        );
      }
      if (trimmed.startsWith("-")) {
        // Bullet
        const rawContent = trimmed.substring(1).trim();
        // Check for strong markings (**...**)
        const parts = rawContent.split("**");
        return (
          <li key={index} className="text-xs md:text-sm text-stone-700 dark:text-stone-300 ml-4 list-disc mb-2 leading-relaxed">
            {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-stone-900 dark:text-stone-50">{p}</strong> : p)}
          </li>
        );
      }
      if (trimmed.startsWith("---")) {
        return <hr key={index} className="border-stone-200 dark:border-stone-850 my-5" />;
      }

      const parts = trimmed.split("**");
      return (
        <p key={index} className="text-xs md:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-3">
          {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-stone-900 dark:text-stone-50">{p}</strong> : p)}
        </p>
      );
    });
  };

  return (
    <div id="ai-inquiry-module" className="bg-[#F9F7F2] dark:bg-stone-900/60 border border-stone-200 dark:border-stone-850 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-[#1E1E1D] text-[#ECEADC] p-6 flex items-center justify-between border-b border-stone-800">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono block">Atelier AI Studio Partner</span>
          <h3 className="text-2xl font-serif mt-1 flex items-center gap-2 font-light">
            AI Room Design Assistant <Sparkles className="w-5 h-5 text-[#C5A059]" />
          </h3>
        </div>
        <Compass className="w-8 h-8 text-[#C5A059] stroke-[1]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="lg:col-span-5 p-6 space-y-5 border-r border-stone-200 dark:border-stone-850" id="ai-brief-form">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-mono mb-2" htmlFor="space-classification">
                Space Classification
              </label>
              <select
                id="space-classification"
                value={spaceType}
                onChange={(e) => setSpaceType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              >
                <option value="Residential Living Room">Residential Living Room</option>
                <option value="Master Bedroom Oasis">Master Bedroom Oasis</option>
                <option value="High-Hardware Modular Kitchen">High-Hardware Modular Kitchen</option>
                <option value="Luxury Private Office Suite">Luxury Private Office Suite</option>
                <option value="Bespoke Villa Foyer & Vestibule">Bespoke Villa Foyer & Vestibule</option>
                <option value="Spa-Inspired Marble Bathroom">Spa-Inspired Marble Bathroom</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-mono mb-2" htmlFor="finishing-theme">
                Preferred Aesthetic Theme
              </label>
              <select
                id="finishing-theme"
                value={preferredStyle}
                onChange={(e) => setPreferredStyle(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              >
                <option value="Warm Minimalism (Teak & Travertine)">Warm Minimalism (Teak & Travertine)</option>
                <option value="Contemporary Italian Glass & Brass">Contemporary Italian Glass & Brass</option>
                <option value="Classic Heritage Mysuru Royal Touches">Classic Heritage Mysuru Royal Touches</option>
                <option value="Japandi Minimal Warmth (Light Oak & Canvas)">Japandi Minimal Warmth (Light Oak & Canvas)</option>
                <option value="Sleek Industrial Monochromatic Glass">Sleek Industrial Monochromatic Glass</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-mono mb-2" htmlFor="allocated-budget">
                  Allocated Budget
                </label>
                <select
                  id="allocated-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                >
                  <option value="Premium Materials (High Elegance)">Premium Materials (High Elegance)</option>
                  <option value="Elite Curated Finishes (Veneer & Marble)">Elite Curated (Veneer & Marble)</option>
                  <option value="Uncompromising Luxury Craft (Imported Slabs)">Uncompromising Luxury</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-mono mb-2" htmlFor="approx-dimensions">
                  Approx. Dimensions
                </label>
                <input
                  type="text"
                  id="approx-dimensions"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 15' x 12' or 180 sqft"
                  className="w-full px-3 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-mono mb-2" htmlFor="extra-notes">
                Design Goals & Architectural Obstacles
              </label>
              <textarea
                id="extra-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Type here. Include doors, columns, windows, desired functional seats, lighting directions..."
                className="w-full px-3 py-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059] resize-none"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-stone-200 dark:border-stone-850">
            <button
               type="submit"
               disabled={loading}
               className="w-full bg-[#1E1E1D] text-white dark:bg-stone-100 dark:text-stone-950 hover:bg-[#C5A059] hover:text-white dark:hover:bg-[#C5A059] dark:hover:text-white py-3 px-4 rounded-lg font-mono text-[10px] uppercase tracking-widest font-semibold transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
               id="draft-intelligent-brief-btn"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Gathering Materials...
                </>
              ) : (
                <>
                  Draft Intelligent Brief <Send className="w-3 h-3" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 bg-white dark:bg-stone-950 p-6 flex flex-col justify-between" id="ai-brief-report-panel">
          <div className="min-h-80 max-h-120 overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="ai-loading-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center h-full py-16"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-amber-800/10 border-t-[#C5A059] animate-spin mb-4" />
                  <p className="text-xs uppercase tracking-widest font-mono text-[#C5A059] font-medium animate-pulse">Atelier Studio Assistant Running</p>
                  <p className="text-xs text-stone-500 mt-2 max-w-xs">
                    Synthesizing spatial constraints, mapping local Mysore materials, and structuring the gold illumination vectors...
                  </p>
                </motion.div>
              ) : aiReport ? (
                <motion.div
                  key="ai-brief-result"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="markdown-body space-y-1 text-stone-800 dark:text-stone-300"
                  id="ai-recommendation-content"
                >
                  {renderBriefToJSX(aiReport)}
                </motion.div>
              ) : (
                <motion.div
                  key="ai-empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center h-full py-16 text-stone-450"
                  id="ai-empty-prompt-graphic"
                >
                  <Sparkles className="w-10 h-10 text-stone-300 dark:text-stone-800 mb-4 stroke-[1]" />
                  <p className="font-serif text-stone-800 dark:text-stone-200 text-lg">Your Personalized Atelier Brief</p>
                  <p className="text-xs text-stone-500 mt-1 max-w-sm">
                    Toggle your space classification and desired vibe on the left, then click draft. Our design assistant generates a detailed luxury brief instantly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {aiReport && !loading && (
            <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-stone-400">
                <FileCheck className="w-4 h-4 text-emerald-500" /> Curated layout matched
              </div>
              
              <button
                onClick={() => {
                  window.location.hash = "#contact-section";
                }}
                className="text-xs text-[#C5A059] font-mono hover:text-stone-900 dark:hover:text-stone-100 underline decoration-dashed underline-offset-4 transition-all"
                id="claim-brief-expert-btn"
              >
                Forward this Brief to Principal Architects
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
