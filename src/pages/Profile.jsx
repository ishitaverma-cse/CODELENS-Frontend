import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyProfile, updateMyProfile } from '../services/profileService';
import LogoutButton from '../components/LogoutButton';

export default function Profile() {
  const { user, profile } = useAuth();

  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;

      try {
        const data = await getMyProfile(user.id);

        setFullName(data.full_name || '');
        setAvatarUrl(data.avatar_url || '');
      } catch (err) {
        setError(err.message || 'Unable to load profile.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const updatedProfile = await updateMyProfile(user.id, {
        full_name: fullName.trim(),
        avatar_url: avatarUrl.trim(),
      });

      setFullName(updatedProfile.full_name || '');
      setAvatarUrl(updatedProfile.avatar_url || '');
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F2EC]">
        <p className="text-[#173B46]">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F2EC] p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#173B46]">
              My Profile
            </h1>
            <p className="text-sm text-[#347C80] mt-2">
              Manage your CODELENS account.
            </p>
          </div>

          <LogoutButton />
        </div>

        <div className="mb-8">
          <p className="text-sm text-gray-500">Email address</p>
          <p className="font-medium text-[#173B46] mt-1">
            {user?.email}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Your registered email address.
          </p>
        </div>

        {profile?.full_name && (
          <p className="text-sm text-gray-500 mb-4">
            Current profile: {profile.full_name}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#347C80]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Avatar URL (optional)
            </label>

            <input
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://example.com/avatar.png"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#347C80]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="text-sm text-green-700">{success}</p>
          )}

          <button
            type="submit"
            disabled={saving || !fullName.trim()}
            className="w-full bg-[#173B46] text-white py-3 rounded-lg font-medium hover:bg-[#245563] disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
