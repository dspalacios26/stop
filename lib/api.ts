export interface StockQuote {
    symbol: string;
    price: number;
    change: number;
    changePercent: number;
}

export interface StockSearchResult {
    symbol: string;
    name: string;
}

const API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY || "d4ph5spr01qjpnav9720d4ph5spr01qjpnav972g";

export async function searchStocks(query: string): Promise<StockSearchResult[]> {
    if (!query) return [];

    try {
        const res = await fetch(
            `https://finnhub.io/api/v1/search?q=${query}&token=${API_KEY}`
        );
        const data = await res.json();
        if (data.result) {
            return data.result
                .filter((item: any) => !item.symbol.includes(".")) // Filter out non-US common stocks if possible
                .slice(0, 10)
                .map((match: any) => ({
                    symbol: match.symbol,
                    name: match.description,
                }));
        }
        return [];
    } catch (error) {
        console.error("Search failed:", error);
        return [];
    }
}

export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
    try {
        const res = await fetch(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
        );
        const data = await res.json();

        // Finnhub returns 0s if invalid symbol
        if (data.c === 0 && data.d === 0) return null;

        return {
            symbol: symbol,
            price: data.c, // Current price
            change: data.d, // Change
            changePercent: data.dp, // Percent change
        };
    } catch (error) {
        console.error("Quote fetch failed:", error);
        return null;
    }
}
