import { Link } from "react-router-dom";

const StockCard = ({ symbol, quote }) => {
  if (!quote) return null;
  const changePercent = quote.dp?.toFixed(2);
  const isPositive = quote.d >= 0;

  return (
    <div className="border rounded p-4 bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{symbol}</h3>
        <Link to={`/stocks/${symbol}`} className="text-primary text-sm">
          Details
        </Link>
      </div>
      <div className="mt-2 text-2xl font-bold">${quote.c}</div>
      <div className={`text-sm ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
        {isPositive ? "+" : ""}{quote.d} ({changePercent}%)
      </div>
      <div className="mt-2 text-xs text-slate-500">
        High: {quote.h} · Low: {quote.l} · Prev Close: {quote.pc}
      </div>
    </div>
  );
};

export default StockCard;
