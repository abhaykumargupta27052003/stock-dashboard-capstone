import { useEffect, useState } from "react";
import api from "../services/api.js";
import StockCard from "../components/stock/StockCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const DashboardPage = () => {
  const { user, refreshMe } = useAuth();
  const [symbol, setSymbol] = useState("");
  const [quote, setQuote] = useState(null);
  const [watchlistQuotes, setWatchlistQuotes] = useState([]);
  const [error, setError] = useState("");

  const fetchQuote = async (target) => {
    const { data } = await api.get(`/stocks/quote/${target}`);
    return data;
  };

  const handleSearch = async () => {
    setError("");
    try {
      const data = await fetchQuote(symbol.toUpperCase());
      setQuote(data);
    } catch (err) {
      setError("Unable to fetch quote");
    }
  };

  const loadWatchlist = async () => {
    if (!user?.watchlist?.length) {
      setWatchlistQuotes([]);
      return;
    }

    const results = await Promise.all(
      user.watchlist.map(async (s) => {
        try {
          return await fetchQuote(s);
        } catch {
          return null;
        }
      })
    );

    setWatchlistQuotes(results.filter(Boolean));
  };

  const addToWatchlist = async () => {
    if (!symbol) return;
    await api.post("/watchlist", { symbol: symbol.toUpperCase() });
    await refreshMe();
  };

  const removeFromWatchlist = async (sym) => {
    await api.delete(`/watchlist/${sym}`);
    await refreshMe();
  };

  useEffect(() => {
    loadWatchlist();
  }, [user?.watchlist?.join(",")]);

  return (
    <div className="container-max mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <div className="bg-white dark:bg-slate-900 p-4 rounded border mb-6">
        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            placeholder="Search by symbol (AAPL)"
            className="border rounded px-3 py-2"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
          />
          <button onClick={handleSearch} className="px-4 py-2 bg-primary text-white rounded">
            Search
          </button>
          <button onClick={addToWatchlist} className="px-4 py-2 bg-accent text-white rounded">
            Add to watchlist
          </button>
        </div>
        {error && <div className="mt-3 text-rose-600">{error}</div>}
        {quote && (
          <div className="mt-4">
            <StockCard symbol={quote.symbol} quote={quote.quote} />
          </div>
        )}
      </div>

      <h2 className="text-xl font-semibold mb-3">Watchlist</h2>
      {user?.watchlist?.length ? (
        <div className="grid md:grid-cols-2 gap-4">
          {watchlistQuotes.map((q) => (
            <div key={q.symbol} className="relative">
              <StockCard symbol={q.symbol} quote={q.quote} />
              <button
                onClick={() => removeFromWatchlist(q.symbol)}
                className="absolute top-2 right-2 text-xs bg-rose-600 text-white px-2 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-slate-500">No stocks saved yet.</div>
      )}
    </div>
  );
};

export default DashboardPage;
