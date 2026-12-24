import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

import { signIn } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
    } catch (err) {
      setError(err.message || 'Unable to log in.');
    } finally {
      setLoading(false);
    }
  };

  // Redirect authenticated users to Dashboard
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F3F2EC] flex items-center justify-center">
        <p className="text-[#173B46]">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F3F2EC] flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#173B46]">
            CODELENS
          </h1>

          <p className="text-sm text-[#347C80] mt-2">
            See beyond the syntax.
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-[#173B46]">
          Welcome back
        </h2>

        <p className="text-gray-500 mt-2 mb-6">
          Log in to continue reviewing your code.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#347C80]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#347C80]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#173B46] text-white py-3 rounded-lg font-medium hover:bg-[#245563] disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>

        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#347C80] font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
}
