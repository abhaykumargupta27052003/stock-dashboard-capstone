import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";
import ChartComponent from "../components/stock/ChartComponent.jsx";

const StockDetailsPage = () => {
  const { symbol } = useParams();
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState(null);
  const [days, setDays] = useState(7);
  const [form, setForm] = useState({ type: "buy", quantity: 1, price: 0 });
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const [quoteRes, historyRes] = await Promise.all([
      api.get(`/stocks/quote/${symbol}`),
      api.get(`/stocks/history/${symbol}?days=${days}`)
    ]);
    setQuote(quoteRes.data.quote);
    setHistory(historyRes.data.history);
    setForm((prev) => ({ ...prev, price: quoteRes.data.quote.c || 0 }));
  };

  const submitTrade = async () => {
    setMessage("");
    try {
      await api.post("/transactions", { symbol, ...form });
      setMessage("Trade request submitted and pending admin approval.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to submit request");
    }
  };

  useEffect(() => {
    loadData();
  }, [symbol, days]);

  return (
    <div className="container-max mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-2">{symbol} Details</h1>
      {quote && (
        <div className="mb-4 text-slate-600 dark:text-slate-300">
          Current: ${quote.c} · High: {quote.h} · Low: {quote.l}
        </div>
      )}

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setDays(7)}
          className={`px-3 py-1 rounded ${days === 7 ? "bg-primary text-white" : "bg-slate-200"}`}
        >
          7 days
        </button>
        <button
          onClick={() => setDays(30)}
          className={`px-3 py-1 rounded ${days === 30 ? "bg-primary text-white" : "bg-slate-200"}`}
        >
          30 days
        </button>
      </div>

      <ChartComponent history={history} />

      <div className="mt-6 bg-white dark:bg-slate-900 p-4 rounded border">
        <h2 className="text-lg font-semibold mb-3">Trade Request</h2>
        <div className="flex flex-wrap gap-3">
          <select
            className="border rounded px-3 py-2"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
          <input
            type="number"
            min="1"
            className="border rounded px-3 py-2"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
          />
          <input
            type="number"
            min="0"
            className="border rounded px-3 py-2"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          />
          <button onClick={submitTrade} className="px-4 py-2 bg-accent text-white rounded">
            Submit
          </button>
        </div>
        {message && <div className="mt-3 text-sm">{message}</div>}
      </div>
    </div>
  );
};

export default StockDetailsPage;
