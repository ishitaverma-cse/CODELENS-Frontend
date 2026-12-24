import { useState } from 'react';
import { signOut } from '../services/authService';

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setError('');
    setLoading(true);

    try {
      await signOut();
    } catch (err) {
      setError(err.message || 'Unable to log out. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="bg-[#173B46] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#245563] disabled:opacity-60"
      >
        {loading ? 'Logging out...' : 'Log out'}
      </button>

      {error && (
        <p className="text-sm text-red-600 mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
