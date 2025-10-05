"use server";

export async function getExchangeRate() {
  // In a real app, you would fetch this from a third-party API
  // e.g., fetch('https://api.exchangerate-api.com/v4/latest/USD')
  try {
    const baseRate = 5.25; // Base USD to BRL rate
    const fluctuation = (Math.random() - 0.5) * 0.1; // Fluctuation between -0.05 and +0.05
    const rate = baseRate + fluctuation;
    return { data: { rate: parseFloat(rate.toFixed(4)) }, error: null };
  } catch (error) {
    return { data: null, error: "Failed to fetch exchange rate." };
  }
}
