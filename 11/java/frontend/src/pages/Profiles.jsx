import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Profiles() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        // In a real app, you'd need the token for this request
        // axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        axios.get('http://localhost:8080/api/users')
            .then(response => {
                setProfiles(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Could not fetch profiles. Please try again later.');
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center py-20">Loading profiles...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Discover Profiles</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {profiles.map(profile => (
                    <div key={profile.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                        <div className="h-48 bg-gradient-to-r from-rose-200 to-pink-200"></div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{profile.name}</h3>
                            <p className="text-gray-500 text-sm mb-4">{profile.gender} • {profile.email}</p>
                            <p className="text-gray-600 mb-6">{profile.bio || "No bio available."}</p>
                            <button className="w-full py-2 px-4 rounded-lg bg-rose-50 text-rose-600 font-medium hover:bg-rose-100 transition-colors">
                                View Profile
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
