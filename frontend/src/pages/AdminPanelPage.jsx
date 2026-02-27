import { useEffect, useState } from "react";
import api from "../services/api.js";
import TransactionTable from "../components/trading/TransactionTable.jsx";

const AdminPanelPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const [txRes, userRes] = await Promise.all([
        api.get("/transactions/all"),
        api.get("/auth/users")
      ]);
      setTransactions(txRes.data.transactions);
      setUsers(userRes.data.users);
    } catch (err) {
      setError("Failed to load admin data");
    }
  };

  const handleApprove = async (id) => {
    await api.put(`/transactions/${id}/approve`);
    load();
  };

  const handleReject = async (id) => {
    await api.put(`/transactions/${id}/reject`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container-max mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Admin Panel</h1>
      {error && <div className="text-rose-600 mb-3">{error}</div>}

      <h2 className="text-lg font-semibold mb-2">Pending Transactions</h2>
      <TransactionTable
        transactions={transactions}
        onApprove={handleApprove}
        onReject={handleReject}
        showActions
      />

      <h2 className="text-lg font-semibold mt-6 mb-2">All Users</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="px-3 py-2">{u.name}</td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanelPage;
