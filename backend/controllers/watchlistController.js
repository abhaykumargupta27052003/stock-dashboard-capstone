import User from "../models/User.js";

export const getWatchlist = async (req, res) => {
  res.json({ watchlist: req.user.watchlist || [] });
};

export const addToWatchlist = async (req, res) => {
  const symbol = req.body.symbol?.toUpperCase();
  if (!symbol) {
    return res.status(400).json({ message: "Symbol is required" });
  }

  if (!req.user.watchlist.includes(symbol)) {
    req.user.watchlist.push(symbol);
    await req.user.save();
  }

  res.json({ watchlist: req.user.watchlist });
};

export const removeFromWatchlist = async (req, res) => {
  const symbol = req.params.symbol?.toUpperCase();
  if (!symbol) {
    return res.status(400).json({ message: "Symbol is required" });
  }

  req.user.watchlist = req.user.watchlist.filter((s) => s !== symbol);
  await req.user.save();

  res.json({ watchlist: req.user.watchlist });
};
