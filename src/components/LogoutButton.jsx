import { useState } from 'react';
import { LogOut } from 'lucide-react';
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
            setError(err.message || 'Unable to log out.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="shrink-0">
            <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                title="Log out"
                aria-label="Log out"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors disabled:opacity-50"
            >
                <LogOut size={20} />
            </button>

            {error && (
                <p className="text-xs text-red-400 mt-2">
                    {error}
                </p>
            )}
        </div>
    );
}
