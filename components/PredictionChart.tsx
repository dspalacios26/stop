"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
} from "recharts";
import { PredictionData } from "@/lib/prediction";
import { motion } from "framer-motion";

interface PredictionChartProps {
    data: PredictionData;
}

export default function PredictionChart({ data }: PredictionChartProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-[500px] bg-black border border-white/20 p-6 relative overflow-hidden"
        >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary" />

            <div className="mb-8 flex justify-between items-end border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-4xl font-mono font-bold text-white tracking-tighter">
                        {data.symbol} <span className="text-primary text-sm align-top">PROJECTION</span>
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono mt-1">
                        ALGORITHM: MONTE_CARLO_SIM // ITERATIONS: 1000
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-5xl font-mono font-bold text-white tracking-tighter">
                        ${data.currentPrice.toFixed(2)}
                    </div>
                    <div className={`text-sm font-mono font-bold mt-1 px-2 py-0.5 inline-block ${data.recommendation === "BUY" ? "bg-green-500/20 text-green-500" :
                            data.recommendation === "SELL" ? "bg-red-500/20 text-red-500" : "bg-yellow-500/20 text-yellow-500"
                        }`}>
                        SIGNAL: {data.recommendation}
                    </div>
                </div>
            </div>

            <ResponsiveContainer width="100%" height="75%">
                <AreaChart data={data.paths}>
                    <defs>
                        <linearGradient id="colorBull" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#FF4D00" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorBear" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} horizontal={true} />
                    <XAxis
                        dataKey="date"
                        stroke="#666"
                        tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: 'numeric', day: 'numeric' })}
                        tick={{ fontSize: 10, fontFamily: 'monospace' }}
                        axisLine={false}
                        tickLine={false}
                        dy={10}
                    />
                    <YAxis
                        stroke="#666"
                        domain={['auto', 'auto']}
                        tick={{ fontSize: 10, fontFamily: 'monospace' }}
                        tickFormatter={(value) => `$${value}`}
                        axisLine={false}
                        tickLine={false}
                        dx={-10}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#000",
                            border: "1px solid #333",
                            borderRadius: "0px",
                            fontFamily: "monospace",
                        }}
                        itemStyle={{ fontSize: "12px" }}
                        labelStyle={{ color: "#666", marginBottom: "5px" }}
                        cursor={{ stroke: '#FF4D00', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="bull"
                        stroke="#22c55e"
                        strokeWidth={1}
                        fillOpacity={1}
                        fill="url(#colorBull)"
                        name="BULL"
                    />
                    <Area
                        type="monotone"
                        dataKey="base"
                        stroke="#FF4D00"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorBase)"
                        name="BASE"
                    />
                    <Area
                        type="monotone"
                        dataKey="bear"
                        stroke="#ef4444"
                        strokeWidth={1}
                        fillOpacity={1}
                        fill="url(#colorBear)"
                        name="BEAR"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>
    );
}
