const TransactionTable = ({ transactions, onApprove, onReject, showActions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border">
        <thead className="bg-slate-100 dark:bg-slate-800">
          <tr>
            <th className="px-3 py-2 text-left">Symbol</th>
            <th className="px-3 py-2 text-left">Type</th>
            <th className="px-3 py-2 text-left">Qty</th>
            <th className="px-3 py-2 text-left">Price</th>
            <th className="px-3 py-2 text-left">Status</th>
            {showActions && <th className="px-3 py-2 text-left">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id} className="border-t">
              <td className="px-3 py-2">{t.symbol}</td>
              <td className="px-3 py-2 capitalize">{t.type}</td>
              <td className="px-3 py-2">{t.quantity}</td>
              <td className="px-3 py-2">{t.price}</td>
              <td className="px-3 py-2 capitalize">{t.status}</td>
              {showActions && (
                <td className="px-3 py-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onApprove(t._id)}
                      className="px-2 py-1 bg-emerald-600 text-white rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => onReject(t._id)}
                      className="px-2 py-1 bg-rose-600 text-white rounded"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
