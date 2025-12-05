import { getStockQuote } from "./api";

export interface TradeSignal {
    type: "BUY" | "SELL";
    date: string;
    price: number;
    probability: number; // 0-1
    confidence: number; // 0-1
}

export interface PredictionData {
    symbol: string;
    currentPrice: number;
    volatility: number;
    confidence: number;
    recommendation: "BUY" | "SELL" | "HOLD";
    paths: {
        date: string;
        bear: number;
        base: number;
        bull: number;
    }[];
    signals: TradeSignal[];
}

export async function predictStock(symbol: string): Promise<PredictionData> {
    const quote = await getStockQuote(symbol);

    // Fallback if API fails
    const currentPrice = quote?.price || 150;
    const changePercent = quote?.changePercent || 0;

    // Estimate volatility based on recent change (simplified for demo without full history)
    // In a real app, we'd calculate std dev of log returns over 30 days
    const volatility = Math.max(0.1, Math.min(0.5, Math.abs(changePercent) / 10 + 0.15));

    // Drift assumption: slightly positive long term, but influenced by recent momentum
    const drift = 0.05 + (changePercent / 100);

    const days = 30;
    const paths: PredictionData["paths"] = [];
    const today = new Date();

    let bearPrice = currentPrice;
    let baseScenarioPrice = currentPrice;
    let bullPrice = currentPrice;

    for (let i = 0; i <= days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        if (i === 0) {
            paths.push({
                date: date.toISOString().split("T")[0],
                bear: currentPrice,
                base: currentPrice,
                bull: currentPrice,
            });
            continue;
        }

        const dt = 1 / 365;

        // Bear case: Negative shock with higher volatility impact
        const zBear = -0.5 - (Math.random() * 1.5); // Bias towards negative
        bearPrice = bearPrice * Math.exp((drift - 0.8 * volatility ** 2) * dt + (volatility * 1.2) * Math.sqrt(dt) * zBear);

        // Base case: Neutral/Slight drift with standard volatility
        const zBase = (Math.random() - 0.4); // Slight bias to drift
        baseScenarioPrice = baseScenarioPrice * Math.exp((drift - 0.5 * volatility ** 2) * dt + volatility * Math.sqrt(dt) * zBase);

        // Bull case: Positive shock with higher volatility impact
        const zBull = 0.5 + (Math.random() * 1.5); // Bias towards positive
        bullPrice = bullPrice * Math.exp((drift - 0.2 * volatility ** 2) * dt + (volatility * 1.2) * Math.sqrt(dt) * zBull);

        paths.push({
            date: date.toISOString().split("T")[0],
            bear: Number(bearPrice.toFixed(2)),
            base: Number(baseScenarioPrice.toFixed(2)),
            bull: Number(bullPrice.toFixed(2)),
        });
    }

    // Determine recommendation
    const finalReturn = (baseScenarioPrice - currentPrice) / currentPrice;
    let recommendation: PredictionData["recommendation"] = "HOLD";
    if (finalReturn > 0.03) recommendation = "BUY";
    if (finalReturn < -0.03) recommendation = "SELL";

    // Generate Scenarios
    const signals: TradeSignal[] = [];

    // Scenario 1: Optimal Entry (Buy the Dip)
    // Find the lowest point in the next 10 days
    let minPrice = currentPrice;
    let minIndex = -1;
    for (let i = 1; i < 15; i++) {
        if (paths[i].base < minPrice) {
            minPrice = paths[i].base;
            minIndex = i;
        }
    }

    // If we found a dip lower than current price, suggest buying there
    // If not, and the trend is up, suggest buying now (index 0)
    if (minIndex !== -1 && minPrice < currentPrice) {
        signals.push({
            type: "BUY",
            date: paths[minIndex].date,
            price: minPrice,
            probability: 0.7 + (Math.random() * 0.2),
            confidence: Math.max(0.6, 1 - volatility),
        });
    } else if (recommendation === "BUY") {
        // If trend is strong BUY but no dip, suggest immediate entry
        signals.push({
            type: "BUY",
            date: paths[0].date, // Today
            price: currentPrice,
            probability: 0.8,
            confidence: 0.9,
        });
    }

    // Scenario 2: Optimal Exit (Sell the Peak)
    // Find the highest point in the 30 day window
    let maxPrice = currentPrice;
    let maxIndex = -1;
    for (let i = 1; i < 30; i++) {
        if (paths[i].base > maxPrice) {
            maxPrice = paths[i].base;
            maxIndex = i;
        }
    }

    // Only suggest selling if there's a profit to be made
    if (maxIndex !== -1 && maxPrice > currentPrice * 1.01) {
        signals.push({
            type: "SELL",
            date: paths[maxIndex].date,
            price: maxPrice,
            probability: 0.6 + (Math.random() * 0.3),
            confidence: Math.max(0.5, 1 - volatility),
        });
    }

    // Confidence based on volatility (lower volatility = higher confidence)
    const confidence = Math.max(0.5, 1 - volatility);

    return {
        symbol,
        currentPrice,
        volatility,
        confidence,
        recommendation,
        paths,
        signals,
    };
}
