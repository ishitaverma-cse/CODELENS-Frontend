import { useEffect, useState } from 'react';
import {
    NavLink,
    Outlet,
    useLocation,
} from 'react-router-dom';

import {
    LayoutDashboard,
    Code2,
    History,
    UserRound,
    ScanSearch,
    Menu,
    X,
    ChevronRight,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import LogoutButton from '../components/LogoutButton';

const navigation = [
    {
        name: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        name: 'New Review',
        path: '/review/new',
        icon: Code2,
    },
    {
        name: 'Review History',
        path: '/reviews',
        icon: History,
    },
    {
        name: 'Profile',
        path: '/profile',
        icon: UserRound,
    },
];

export default function AppLayout() {
    const { profile, user } = useAuth();
    const location = useLocation();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const displayName =
        profile?.full_name ||
        user?.user_metadata?.full_name ||
        'Developer';

    const initials = displayName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

    // Close mobile sidebar after navigation
    useEffect(() => {
        setSidebarOpen(false);
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-[#F3F2EC] text-[#173B46]">

            {/* Mobile Header */}
            <header className="md:hidden h-16 bg-[#101F29] text-white flex items-center justify-between px-5 sticky top-0 z-30">

                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#E5A36B] flex items-center justify-center">
                        <ScanSearch size={21} className="text-[#101F29]" />
                    </div>

                    <span className="font-bold tracking-wide text-lg">
                        CODELENS
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                    aria-expanded={sidebarOpen}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                    {sidebarOpen ? (
                        <X size={25} />
                    ) : (
                        <Menu size={25} />
                    )}
                </button>
            </header>

            <div className="flex min-h-[calc(100vh-4rem)] md:min-h-screen">

                {/* Mobile backdrop */}
                {sidebarOpen && (
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    />
                )}

                {/* Sidebar */}
                <aside
                    className={`
            fixed md:sticky top-0 left-0 z-50
            w-72 md:w-64 h-screen
            bg-[#101F29] text-white
            flex flex-col shrink-0
            transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
                >

                    {/* Brand */}
                    <div className="px-6 py-7 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-[#E5A36B] flex items-center justify-center">
                                <ScanSearch size={24} className="text-[#101F29]" />
                            </div>

                            <div>
                                <h1 className="text-xl font-bold tracking-wide">
                                    CODELENS
                                </h1>

                                <p className="text-xs text-gray-400 mt-0.5">
                                    See beyond the syntax.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-7">
                        <p className="text-xs uppercase tracking-widest text-gray-500 px-3 mb-5">
                            Workspace
                        </p>

                        <div className="space-y-2">
                            {navigation.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${isActive
                                                ? 'bg-[#E5A36B] text-[#101F29]'
                                                : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <span className="flex items-center gap-3">
                                                    <Icon size={19} />
                                                    {item.name}
                                                </span>

                                                {isActive && (
                                                    <ChevronRight size={17} />
                                                )}
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </nav>

                    {/* Signed-in User Section */}
                    <div className="p-4 border-t border-white/10">

                        <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">

                            <div className="w-10 h-10 rounded-full bg-[#E5A36B] text-[#101F29] flex items-center justify-center font-bold text-sm shrink-0">
                                {initials || 'D'}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold truncate">
                                    {displayName}
                                </p>

                                <p className="text-xs text-gray-400 truncate mt-1">
                                    {user?.email}
                                </p>
                            </div>

                            <LogoutButton />

                        </div>

                    </div>

                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}
