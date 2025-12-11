import { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthProvider';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const getProfile = async () => {
            try {
                const { data, error } = await supabase
                    .from('users') // Assuming 'users' table exists as per schema
                    .select('*')
                    .eq('id', user.id)
                    .single();

                if (error && error.code !== 'PGRST116') {
                    throw error;
                }

                // If no profile exists, use basic auth data
                setProfile(data || { full_name: '', email: user.email });
            } catch (error) {
                console.error('Error loading profile:', error);
            } finally {
                setLoading(false);
            }
        };

        getProfile();
    }, [user, navigate]);

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    if (loading) return <div className="text-white text-center mt-20">Loading profile...</div>;

    return (
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
            <div className="mx-auto max-w-2xl">
                <div className="bg-surface p-8 rounded-2xl border border-gray-700 shadow-xl">
                    <h2 className="text-3xl font-bold text-white mb-6">Your Profile</h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400">Email</label>
                            <div className="mt-1 text-white text-lg">{user?.email}</div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400">User ID</label>
                            <div className="mt-1 text-gray-500 font-mono text-sm">{user?.id}</div>
                        </div>

                        {/* Placeholder for future profile fields like Name, Avatar */}
                        {profile?.full_name && (
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Full Name</label>
                                <div className="mt-1 text-white text-lg">{profile.full_name}</div>
                            </div>
                        )}

                        <div className="pt-6 border-t border-gray-700">
                            <h3 className="text-xl font-bold text-white mb-4">Account Actions</h3>
                            <button
                                onClick={handleSignOut}
                                className="bg-red-500/10 text-red-500 hover:bg-red-500/20 px-4 py-2 rounded-md font-medium transition-colors"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
