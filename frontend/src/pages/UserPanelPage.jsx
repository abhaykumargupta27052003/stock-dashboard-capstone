import { useEffect, useState } from "react";
import api from "../services/api.js";
import TransactionTable from "../components/trading/TransactionTable.jsx";

const UserPanelPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const { data } = await api.get("/transactions/mine");
      setTransactions(data.transactions);
    } catch (err) {
      setError("Failed to load transactions");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container-max mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">User Panel</h1>
      {error && <div className="text-rose-600 mb-3">{error}</div>}
      <TransactionTable transactions={transactions} showActions={false} />
    </div>
  );
};

export default UserPanelPage;
