"use client";

import { useState } from "react";

const WEBSITE_TYPES = ["E-commerce", "SaaS", "Lead Generation", "Content/Blog", "Membership"];
const OFFER_TYPES = ["Percentage discount", "Dollar amount off", "Free shipping", "Buy one get one", "Content upgrade", "Free trial"];
const URGENCY_ELEMENTS = ["Limited time", "Limited stock", "Seasonal sale", "Flash sale", "First 100 customers"];
const DEVICE_OPTIONS = ["Desktop only", "Mobile only", "Desktop and Mobile"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-orange-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [websiteType, setWebsiteType] = useState(WEBSITE_TYPES[0]);
  const [productService, setProductService] = useState("");
  const [offerType, setOfferType] = useState(OFFER_TYPES[0]);
  const [urgencyElement, setUrgencyElement] = useState(URGENCY_ELEMENTS[0]);
  const [deviceTargeting, setDeviceTargeting] = useState(DEVICE_OPTIONS[2]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!productService.trim()) { setError("Please enter your product or service."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ websiteType, productService, offerType, urgencyElement, deviceTargeting }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🚪</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Exit Intent Popup Generator</h1>
            <p className="text-xs text-slate-400">Recover abandoning visitors · Conversion · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Stop Visitors From Leaving 🚪</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate 3 exit-intent popup variations with compelling copy, urgency elements, and frequency rules.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🏪 Product / Service *</label>
            <textarea value={productService} onChange={(e) => setProductService(e.target.value)} rows={2}
              placeholder="e.g. Project management software for remote teams..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🌐 Website Type</label>
              <select value={websiteType} onChange={(e) => setWebsiteType(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
                {WEBSITE_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎁 Offer Type</label>
              <select value={offerType} onChange={(e) => setOfferType(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
                {OFFER_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">⏰ Urgency Element</label>
              <select value={urgencyElement} onChange={(e) => setUrgencyElement(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
                {URGENCY_ELEMENTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📱 Device Targeting</label>
              <select value={deviceTargeting} onChange={(e) => setDeviceTargeting(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
                {DEVICE_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating popup variations...</> : <><span>🚪</span> Generate 3 Popup Variations</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-orange-500/10 border-b border-orange-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚪</span>
                <p className="text-orange-300 font-bold text-sm">3 Exit Intent Popup Variations</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Exit Intent Popup Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
