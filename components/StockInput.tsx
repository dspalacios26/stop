"use client";

import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchStocks, StockSearchResult } from "@/lib/api";
import { useDebounce } from "@/hooks/use-debounce";

interface StockInputProps {
    onSearch: (symbol: string) => void;
    isLoading?: boolean;
}

export default function StockInput({ onSearch, isLoading }: StockInputProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<StockSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const debouncedQuery = useDebounce(query, 500);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchResults = async () => {
            if (!debouncedQuery) {
                setResults([]);
                return;
            }
            setIsSearching(true);
            const data = await searchStocks(debouncedQuery);
            setResults(data);
            setIsSearching(false);
            setShowResults(true);
        };

        fetchResults();
    }, [debouncedQuery]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.toUpperCase());
            setShowResults(false);
        }
    };

    const handleSelect = (symbol: string) => {
        setQuery(symbol);
        onSearch(symbol);
        setShowResults(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full max-w-lg mx-auto z-50">
            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative group"
            >
                <div className="relative flex items-center">
                    <Search className="absolute left-4 text-muted-foreground w-4 h-4" />
                    <Input
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setShowResults(true);
                        }}
                        placeholder="ENTER TICKER OR COMPANY..."
                        className="pl-12 pr-32 h-12 text-base bg-black border-white/20 focus:border-primary rounded-none"
                    />
                    <div className="absolute right-1">
                        <Button
                            type="submit"
                            size="sm"
                            disabled={!query || isLoading}
                            className="h-10 px-4 rounded-none"
                        >
                            {isLoading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <ArrowRight className="w-4 h-4" />
                            )}
                        </Button>
                    </div>
                </div>
            </motion.form>

            <AnimatePresence>
                {showResults && (results.length > 0 || isSearching) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-1 bg-black border border-white/20 shadow-2xl overflow-hidden z-50"
                    >
                        {isSearching ? (
                            <div className="p-4 text-xs text-muted-foreground font-mono text-center">
                                SCANNING MARKET DATA...
                            </div>
                        ) : (
                            <ul>
                                {results.map((result) => (
                                    <li key={result.symbol}>
                                        <button
                                            onClick={() => handleSelect(result.symbol)}
                                            className="w-full px-4 py-3 text-left hover:bg-white/5 flex justify-between items-center group transition-colors"
                                        >
                                            <span className="font-mono font-bold text-primary group-hover:text-white transition-colors">
                                                {result.symbol}
                                            </span>
                                            <span className="text-xs text-muted-foreground uppercase tracking-wider truncate max-w-[200px]">
                                                {result.name}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
