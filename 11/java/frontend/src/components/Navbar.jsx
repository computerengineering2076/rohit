import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
                            HeartConnect
                        </Link>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Home</Link>
                        <Link to="/profiles" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Profiles</Link>
                        <Link to="/about" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Success Stories</Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link to="/login" className="text-gray-600 hover:text-rose-500 font-medium transition-colors">Login</Link>
                        <Link to="/register" className="px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                            Join Now
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
