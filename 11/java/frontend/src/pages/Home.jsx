import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-rose-50">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-rose-100/50 to-white/90"></div>
                    {/* Placeholder for background image */}
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 animate-fade-in-up">
                        Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">Perfect Match</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Trusted by millions. Your story of happily ever after begins here.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register" className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white text-lg font-bold shadow-lg hover:shadow-red-500/30 hover:-translate-y-1 transition-all duration-300">
                            Start Your Journey
                        </Link>
                        <Link to="/profiles" className="px-8 py-4 rounded-full bg-white text-rose-600 border-2 border-rose-100 text-lg font-bold shadow-md hover:border-rose-200 hover:bg-rose-50 transition-all duration-300">
                            Browse Profiles
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Why Choose Us?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Verified Profiles", desc: "100% verified profiles for a safe experience.", icon: "🛡️" },
                            { title: "Intelligent Matching", desc: "AI-driven algorithms to find compatible partners.", icon: "✨" },
                            { title: "Privacy Control", desc: "You decide who sees your information.", icon: "🔒" }
                        ].map((feature, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:shadow-rose-100/50 transition-all duration-300 group">
                                <div className="text-4xl mb-6 bg-white w-16 h-16 flex items-center justify-center rounded-2xl shadow-sm group-hover:scale-110 transition-transform">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
