"use client";

import { TradeSignal } from "@/lib/prediction";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Target, Activity } from "lucide-react";

interface TradeSignalsProps {
    signals: TradeSignal[];
}

export default function TradeSignals({ signals }: TradeSignalsProps) {
    if (signals.length === 0) {
        return (
            <div className="w-full p-6 border border-white/10 bg-black text-center">
                <p className="text-muted-foreground font-mono text-sm">NO CLEAR SIGNALS DETECTED IN TIMEFRAME</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {signals.map((signal, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative p-6 bg-black border border-white/10 overflow-hidden group hover:border-primary/50 transition-colors"
                >
                    <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-40 transition-opacity">
                        {signal.type === "BUY" ? (
                            <ArrowUpRight className="w-12 h-12 text-green-500" />
                        ) : (
                            <ArrowDownRight className="w-12 h-12 text-red-500" />
                        )}
                    </div>

                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <div>
                                <div className={`text-xs font-bold tracking-widest mb-1 ${signal.type === "BUY" ? "text-green-500" : "text-red-500"
                                    }`}>
                                    {signal.type === "BUY" ? "SCENARIO: ACCUMULATION" : "SCENARIO: LIQUIDATION"}
                                </div>
                                <div className="text-2xl font-mono font-bold text-white">
                                    ${signal.price.toFixed(2)}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs text-muted-foreground tracking-widest mb-1">
                                    {signal.type === "BUY" ? "BEST_ENTRY_DATE" : "BEST_EXIT_DATE"}
                                </div>
                                <div className="text-sm font-mono text-white">
                                    {new Date(signal.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">PROBABILITY</span>
                                <span className="text-white font-mono">{(signal.probability * 100).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 w-full bg-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${signal.probability * 100}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className={`h-full ${signal.type === "BUY" ? "bg-green-500" : "bg-red-500"}`}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">CONFIDENCE</span>
                                <span className="text-white font-mono">{(signal.confidence * 100).toFixed(0)}%</span>
                            </div>
                            <div className="h-1 w-full bg-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${signal.confidence * 100}%` }}
                                    transition={{ duration: 1, delay: 0.7 }}
                                    className="h-full bg-primary"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute bottom-2 right-2 flex gap-1">
                        <div className="w-1 h-1 bg-white/20 rounded-full" />
                        <div className="w-1 h-1 bg-white/20 rounded-full" />
                        <div className="w-1 h-1 bg-white/20 rounded-full" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
