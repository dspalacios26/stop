"use client";

import { useState } from "react";
import Background from "@/components/Background";
import StockInput from "@/components/StockInput";
import PredictionChart from "@/components/PredictionChart";
import TradeSignals from "@/components/TradeSignals";
import Marquee from "@/components/Marquee";
import { RevealText } from "@/components/RevealText";
import { FadeIn, SlideIn } from "@/components/animations";
import { predictStock, PredictionData } from "@/lib/prediction";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [data, setData] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (symbol: string) => {
    setLoading(true);
    try {
      const result = await predictStock(symbol);
      setData(result);
    } catch (error) {
      console.error("Failed to fetch prediction", error);
    } finally {
      setLoading(false);
    }
  };

  const tickers = [
    "BTC +5.2%", "ETH +2.1%", "SOL +8.4%", "LINK -1.2%", "AVAX +3.1%",
    "MATIC +0.5%", "DOT -0.8%", "UNI +1.5%", "AAVE +4.2%", "CRV -0.4%"
  ];

  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden font-mono selection:bg-primary selection:text-black">
      <Background />

      {/* Header / Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center border-b border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary animate-pulse" />
          <span className="text-sm font-bold tracking-widest text-white">STOXS // SYS</span>
        </div>
        <div className="text-xs text-muted-foreground tracking-widest">
          V.2.0.4 [BETA]
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 z-10 mt-20">
        <div className="w-full max-w-5xl mx-auto space-y-16">

          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 rounded-full bg-primary/5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              <span className="text-[10px] font-bold text-primary tracking-[0.2em]">SYSTEM ONLINE</span>
            </div>

            <RevealText
              text="MARKET INTELLIGENCE"
              className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white justify-center"
              delay={0.1}
            />

            <FadeIn delay={0.8}>
              <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto tracking-wide leading-relaxed border-l-2 border-primary/50 pl-4 text-left">
                ADVANCED ALGORITHMIC PREDICTION ENGINE.
                <br />
                REAL-TIME VOLATILITY ANALYSIS & PROBABILISTIC FORECASTING.
              </p>
            </FadeIn>
          </div>

          <SlideIn delay={1.0} className="w-full flex justify-center">
            <StockInput onSearch={handleSearch} isLoading={loading} />
          </SlideIn>

          <AnimatePresence mode="wait">
            {data && (
              <motion.div
                key={data.symbol}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-8">
                  <div className="p-6 bg-black hover:bg-white/5 transition-colors group">
                    <div className="text-xs text-muted-foreground mb-2 tracking-widest group-hover:text-primary transition-colors">CONFIDENCE_SCORE</div>
                    <div className="text-3xl font-bold text-white">
                      {(data.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-6 bg-black hover:bg-white/5 transition-colors group">
                    <div className="text-xs text-muted-foreground mb-2 tracking-widest group-hover:text-primary transition-colors">VOLATILITY_INDEX</div>
                    <div className="text-3xl font-bold text-white">
                      {(data.volatility * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-6 bg-black hover:bg-white/5 transition-colors group">
                    <div className="text-xs text-muted-foreground mb-2 tracking-widest group-hover:text-primary transition-colors">ALGO_SIGNAL</div>
                    <div className={`text-3xl font-bold ${data.recommendation === "BUY" ? "text-green-500" :
                      data.recommendation === "SELL" ? "text-red-500" : "text-yellow-500"
                      }`}>
                      {data.recommendation}
                    </div>
                  </div>
                </div>

                <PredictionChart data={data} />

                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-primary animate-pulse" />
                    <h3 className="text-sm font-bold tracking-widest text-white">TRADE_SIGNALS // DETECTED</h3>
                  </div>
                  <TradeSignals signals={data.signals} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      <FadeIn delay={1.2} className="w-full z-10 mt-auto border-t border-white/10">
        <Marquee items={tickers} speed={40} />
      </FadeIn>
    </main>
  );
}
