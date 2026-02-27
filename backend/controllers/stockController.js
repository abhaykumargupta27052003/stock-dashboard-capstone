import axios from "axios";

const finnhubClient = axios.create({
  baseURL: "https://finnhub.io/api/v1",
  params: { token: process.env.FINNHUB_API_KEY }
});

export const getQuote = async (req, res) => {
  const symbol = req.params.symbol?.toUpperCase();
  if (!symbol) {
    return res.status(400).json({ message: "Symbol is required" });
  }

  try {
    const { data } = await finnhubClient.get("/quote", { params: { symbol } });
    return res.json({ symbol, quote: data });
  } catch (err) {
    console.error("Quote fetch error:", err.response?.data || err.message);
    return res.status(500).json({
      message: "Failed to fetch quote",
      error: err.response?.data || err.message
    });
  }
};

export const getHistory = async (req, res) => {
  const symbol = req.params.symbol?.toUpperCase();
  const days = Number(req.query.days || 7);
  if (!symbol) {
    return res.status(400).json({ message: "Symbol is required" });
  }

  const now = Math.floor(Date.now() / 1000);
  const from = now - days * 24 * 60 * 60;

  try {
    const { data } = await finnhubClient.get("/stock/candle", {
      params: {
        symbol,
        resolution: "D",
        from,
        to: now
      }
    });

    if (data.s !== "ok") {
      return res.status(404).json({ message: "No historical data" });
    }

    return res.json({ symbol, history: data });
  } catch (err) {
    console.error("History fetch error:", err.response?.data || err.message);
    return res.status(500).json({
      message: "Failed to fetch history",
      error: err.response?.data || err.message
    });
  }
};
