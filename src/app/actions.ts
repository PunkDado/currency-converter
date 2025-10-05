"use server";

export async function getExchangeRate() {
  // In a real app, you would fetch this from a third-party API
  // e.g., fetch('https://api.exchangerate-api.com/v4/latest/USD')
  try {
    const baseRate = 5.35; // Base USD to BRL rate
    const rate = baseRate;
    return { data: { rate: parseFloat(rate.toFixed(4)) }, error: null };
  } catch (error) {
    return { data: null, error: "Failed to fetch exchange rate." };
  }
}
