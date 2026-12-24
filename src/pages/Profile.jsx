import { useEffect, useState } from 'react';
import {
    UserRound,
    Mail,
    Camera,
    Save,
    ShieldCheck,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import {
    getMyProfile,
    updateMyProfile,
} from '../services/profileService';

export default function Profile() {
    const { user, refreshProfile } = useAuth();

    const [fullName, setFullName] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [originalName, setOriginalName] = useState('');
    const [originalAvatarUrl, setOriginalAvatarUrl] = useState('');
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
                setOriginalName(data.full_name || '');
                setOriginalAvatarUrl(data.avatar_url || '');
            } catch (err) {
                setError(err.message || 'Unable to load profile.');
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [user]);

    const initials = (fullName || 'Developer')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        const currentName = fullName.trim();
        const currentAvatarUrl = avatarUrl.trim();

        // Check whether anything actually changed
        if (
            currentName === originalName.trim() &&
            currentAvatarUrl === originalAvatarUrl.trim()
        ) {
            setSuccess('No changes detected. Your profile is already up to date.');
            return;
        }

        setSaving(true);

        try {
            const updatedProfile = await updateMyProfile(user.id, {
                full_name: currentName,
                avatar_url: currentAvatarUrl,
            });

            setFullName(updatedProfile.full_name || '');
            setAvatarUrl(updatedProfile.avatar_url || '');

            setOriginalName(updatedProfile.full_name || '');
            setOriginalAvatarUrl(updatedProfile.avatar_url || '');

            // Synchronize the updated profile across the application
            await refreshProfile();

            setSuccess('Your profile has been updated successfully.');
        } catch (err) {
            setError(err.message || 'Unable to update profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-[#173B46]">Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6 md:p-10">

            {/* Page Heading */}
            <div className="mb-8">
                <p className="text-sm font-semibold tracking-widest text-[#347C80] mb-2">
                    ACCOUNT SETTINGS
                </p>

                <h1 className="text-3xl md:text-4xl font-bold text-[#173B46]">
                    My Profile
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your personal information and account details.
                </p>
            </div>

            <div className="space-y-6">

                {/* Profile Identity Card */}
                <section className="bg-white border border-[#E7E5DC] rounded-2xl p-6 md:p-8">

                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                        <div className="w-20 h-20 rounded-2xl bg-[#E5A36B] text-[#101F29] flex items-center justify-center text-2xl font-bold shrink-0 overflow-hidden">
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt="Profile avatar"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                initials || 'D'
                            )}
                        </div>

                        <div className="min-w-0">
                            <h2 className="text-xl font-bold text-[#173B46]">
                                {fullName || 'Your Profile'}
                            </h2>

                            <p className="text-sm text-gray-500 mt-1 break-all">
                                {user?.email}
                            </p>

                            <div className="inline-flex items-center gap-1.5 mt-3 text-xs font-medium text-[#347C80] bg-[#EAF1EE] px-3 py-1.5 rounded-full">
                                <ShieldCheck size={14} />
                                Account verified
                            </div>
                        </div>

                    </div>
                </section>

                {/* Personal Information */}
                <section className="bg-white border border-[#E7E5DC] rounded-2xl p-6 md:p-8">

                    <div className="mb-7">
                        <h2 className="text-lg font-bold text-[#173B46]">
                            Personal Information
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Update the information associated with your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Full Name */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-[#173B46] mb-2">
                                <UserRound size={16} />
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className="w-full bg-[#FAFAF7] border border-[#DADDD7] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#347C80] focus:ring-2 focus:ring-[#347C80]/10 transition"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-[#173B46] mb-2">
                                <Mail size={16} />
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={user?.email || ''}
                                readOnly
                                className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed outline-none"
                            />

                            <p className="text-xs text-gray-400 mt-2">
                                Your registered email address cannot be changed here.
                            </p>
                        </div>

                        {/* Avatar URL */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-[#173B46] mb-2">
                                <Camera size={16} />
                                Profile Image URL
                                <span className="text-xs text-gray-400 font-normal">
                                    (Optional)
                                </span>
                            </label>

                            <input
                                type="url"
                                value={avatarUrl}
                                onChange={(e) => setAvatarUrl(e.target.value)}
                                placeholder="https://example.com/avatar.png"
                                className="w-full bg-[#FAFAF7] border border-[#DADDD7] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#347C80] focus:ring-2 focus:ring-[#347C80]/10 transition"
                            />

                            <p className="text-xs text-gray-400 mt-2">
                                Add a publicly accessible image URL to personalize your profile.
                            </p>
                        </div>

                        {/* Feedback */}
                        {error && (
                            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                                {error}
                            </p>
                        )}

                        {success && (
                            <p className="text-sm text-[#347C80] bg-[#EAF1EE] border border-[#D5E5DE] rounded-lg p-3">
                                {success}
                            </p>
                        )}

                        {/* Save Button */}
                        <div className="flex justify-end pt-3 border-t border-[#E7E5DC]">
                            <button
                                type="submit"
                                disabled={saving || !fullName.trim()}
                                className="inline-flex items-center justify-center gap-2 bg-[#173B46] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#245563] transition-colors disabled:opacity-60"
                            >
                                <Save size={17} />
                                {saving ? 'Saving Changes...' : 'Save Changes'}
                            </button>
                        </div>

                    </form>
                </section>

            </div>
        </div>
    );
}
