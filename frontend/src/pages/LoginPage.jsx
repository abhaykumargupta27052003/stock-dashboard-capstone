import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [setupKey, setSetupKey] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setError("");
    setLoading(true);
    try {
      await login(payload);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleMakeAdmin = async () => {
    setAdminMessage("");
    setAdminLoading(true);
    try {
      const { data } = await api.post(
        "/auth/make-admin",
        { email: adminEmail },
        { headers: { "x-admin-setup-key": setupKey } }
      );
      setAdminMessage(`Admin enabled for ${data.user.email}. Now login.`);
    } catch (err) {
      setAdminMessage(err.response?.data?.message || "Failed to promote user");
    } finally {
      setAdminLoading(false);
    }
  };

  return (
    <div className="container-max mx-auto px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-slate-900 p-6 rounded border">
        <h1 className="text-2xl font-semibold mb-4">Login</h1>
        {error && <div className="mb-3 text-rose-600">{error}</div>}
        <LoginForm onSubmit={handleSubmit} loading={loading} />
        <p className="mt-4 text-sm">
          No account? <Link to="/signup" className="text-primary">Sign up</Link>
        </p>

        <div className="mt-6 border-t pt-4">
          <h2 className="text-sm font-semibold mb-2">Promote to Admin (one-time)</h2>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full border rounded px-3 py-2"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Admin setup key"
              className="w-full border rounded px-3 py-2"
              value={setupKey}
              onChange={(e) => setSetupKey(e.target.value)}
            />
            <button
              onClick={handleMakeAdmin}
              className="w-full bg-slate-700 text-white py-2 rounded"
              disabled={adminLoading}
            >
              {adminLoading ? "Working..." : "Make Admin"}
            </button>
            {adminMessage && <div className="text-xs text-slate-500">{adminMessage}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
