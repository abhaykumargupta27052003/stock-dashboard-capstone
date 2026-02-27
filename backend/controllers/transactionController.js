import Transaction from "../models/Transaction.js";

export const createTransaction = async (req, res) => {
  const { symbol, type, quantity, price } = req.body;
  if (!symbol || !type || !quantity || !price) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const transaction = await Transaction.create({
    user: req.user._id,
    symbol: symbol.toUpperCase(),
    type,
    quantity,
    price,
    status: "pending"
  });

  res.status(201).json({ transaction });
};

export const listMyTransactions = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ transactions });
};

export const listAllTransactions = async (req, res) => {
  const transactions = await Transaction.find().populate("user", "name email role").sort({ createdAt: -1 });
  res.json({ transactions });
};

export const approveTransaction = async (req, res) => {
  const { id } = req.params;
  const transaction = await Transaction.findById(id);
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transaction.status = "approved";
  await transaction.save();

  res.json({ transaction });
};

export const rejectTransaction = async (req, res) => {
  const { id } = req.params;
  const transaction = await Transaction.findById(id);
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transaction.status = "rejected";
  await transaction.save();

  res.json({ transaction });
};
