import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Listen for authentication changes
    useEffect(() => {
        let mounted = true;

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, currentSession) => {
            if (!mounted) return;

            setSession(currentSession);
            setUser(currentSession?.user ?? null);
            setLoading(false);
        });

        // Restore existing session
        supabase.auth.getSession().then(({ data, error }) => {
            if (!mounted) return;

            if (error) {
                console.error('Session error:', error.message);
            }

            setSession(data?.session ?? null);
            setUser(data?.session?.user ?? null);
            setLoading(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    // Fetch the authenticated user's profile
    useEffect(() => {
        let mounted = true;

        const fetchProfile = async () => {
            if (!user) {
                setProfile(null);
                return;
            }

            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .maybeSingle();

            if (!mounted) return;

            if (error) {
                console.error('Profile fetch error:', error.message);
                setProfile(null);
                return;
            }

            setProfile(data);
        };

        fetchProfile();

        return () => {
            mounted = false;
        };
    }, [user]);

    const refreshProfile = async () => {
        if (!user) {
            setProfile(null);
            return;
        }

        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .maybeSingle();

        if (error) {
            console.error('Profile refresh error:', error.message);
            throw error;
        }

        setProfile(data);
    };

    const value = {
        user,
        session,
        profile,
        loading,
        isAuthenticated: !!user,
        refreshProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to access authentication context
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
};
