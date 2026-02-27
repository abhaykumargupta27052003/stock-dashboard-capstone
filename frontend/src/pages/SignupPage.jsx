import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import SignupForm from "../components/auth/SignupForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const SignupPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setError("");
    setLoading(true);
    try {
      await register(payload);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-max mx-auto px-4 py-10">
      <div className="max-w-md mx-auto bg-white dark:bg-slate-900 p-6 rounded border">
        <h1 className="text-2xl font-semibold mb-4">Create account</h1>
        {error && <div className="mb-3 text-rose-600">{error}</div>}
        <SignupForm onSubmit={handleSubmit} loading={loading} />
        <p className="mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-primary">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
