// import React, { useEffect, useState, useRef } from 'react';
// import { Link } from 'react-router-dom';

// export const Home = () => {
//     const [stats, setStats] = useState({
//         movies: 0,
//         genres: 0,
//         availability: 0,
//         entertainment: 0
//     });

//     const [animatedStats, setAnimatedStats] = useState(false);
//     const statsRef = useRef(null);

//     useEffect(() => {
//         const observer = new IntersectionObserver(
//             (entries) => {
//                 if (entries[0].isIntersecting && !animatedStats) {
//                     setAnimatedStats(true);
//                     animateStats();
//                 }
//             },
//             { threshold: 0.5 }
//         );

//         if (statsRef.current) {
//             observer.observe(statsRef.current);
//         }

//         return () => observer.disconnect();
//     }, [animatedStats]);

//     const animateStats = () => {
//         const targets = { movies: 10000, genres: 100, availability: 100, entertainment: 100 };
//         const duration = 2000;
//         const startTime = Date.now();

//         const updateStats = () => {
//             const elapsed = Date.now() - startTime;
//             const progress = Math.min(elapsed / duration, 1);

//             setStats({
//                 movies: Math.floor(progress * targets.movies),
//                 genres: Math.floor(progress * targets.genres),
//                 availability: Math.floor(progress * targets.availability),
//                 entertainment: Math.floor(progress * targets.entertainment)
//             });

//             if (progress < 1) {
//                 requestAnimationFrame(updateStats);
//             }
//         };

//         requestAnimationFrame(updateStats);
//     };

//     const features = [
//         { icon: "🔍", title: "Search Movies", description: "Powerful search functionality to find any movie instantly" },
//         { icon: "🎬", title: "Movie Details", description: "Comprehensive movie information at your fingertips" },
//         { icon: "⭐", title: "Ratings & Information", description: "Detailed ratings and movie metadata from OMDb API" },
//         { icon: "⚡", title: "Fast Performance", description: "Optimized loading and smooth user experience" },
//         { icon: "📱", title: "Responsive Design", description: "Seamless experience across all devices" },
//         { icon: "🧭", title: "Smooth Navigation", description: "Intuitive routing with React Router" }
//     ];

//     const trendingMovies = [
//         { title: "Inception", year: "2010", rating: "8.8", genre: "Sci-Fi" },
//         { title: "The Dark Knight", year: "2008", rating: "9.0", genre: "Action" },
//         { title: "Interstellar", year: "2014", rating: "8.6", genre: "Sci-Fi" },
//         { title: "Parasite", year: "2019", rating: "8.5", genre: "Thriller" },
//         { title: "The Matrix", year: "1999", rating: "8.7", genre: "Sci-Fi" },
//         { title: "Pulp Fiction", year: "1994", rating: "8.9", genre: "Crime" }
//     ];

//     const journeySteps = [
//         { tech: "HTML", gradient: "from-orange-500 to-red-600" },
//         { tech: "CSS", gradient: "from-blue-500 to-indigo-600" },
//         { tech: "JavaScript", gradient: "from-yellow-500 to-orange-600" },
//         { tech: "React", gradient: "from-cyan-500 to-blue-600" },
//         { tech: "Netflix Clone 🚀", gradient: "from-red-600 to-red-800" }
//     ];

//     const subscriptionPlans = [
//         {
//             name: "Basic",
//             price: "₹199",
//             quality: "720p",
//             devices: "1 Device",
//             features: ["Unlimited Movies & TV Shows", "Watch on Mobile", "Cancel Anytime", "First Month Free"],
//             popular: false
//         },
//         {
//             name: "Standard",
//             price: "₹499",
//             quality: "1080p",
//             devices: "2 Devices",
//             features: ["Unlimited Movies & TV Shows", "Watch on Any Device", "HD Available", "Cancel Anytime", "First Month Free"],
//             popular: true
//         },
//         {
//             name: "Premium",
//             price: "₹799",
//             quality: "4K+HDR",
//             devices: "4 Devices",
//             features: ["Unlimited Movies & TV Shows", "Watch on Any Device", "Ultra HD Available", "Spatial Audio", "Cancel Anytime", "First Month Free"],
//             popular: false
//         }
//     ];

//     return (
//         <div className="min-h-screen bg-black text-white overflow-hidden">

//             {/* Hero Section */}
//             <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
//                     <div className="absolute inset-0 opacity-30">
//                         <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
//                         <div className="absolute top-40 right-10 w-72 h-72 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-1000"></div>
//                         <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-red-700 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-500"></div>
//                     </div>
//                 </div>

//                 <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
//                     <div className="mb-8 animate-fade-in-down">
//                         <span className="inline-block px-6 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-sm font-semibold tracking-wider shadow-lg shadow-red-500/50">
//                             Built by Krish Koshti
//                         </span>
//                     </div>

//                     <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-down">
//                         <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
//                             Unlimited Movies,
//                         </span>
//                         <br />
//                         <span className="text-red-600">TV Shows &</span>
//                         <br />
//                         <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
//                             Entertainment
//                         </span>
//                     </h1>

//                     <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-down">
//                         Discover a world of entertainment with our Netflix-inspired platform.
//                         Search millions of movies, explore detailed information, and experience
//                         a premium streaming interface built with modern web technologies.
//                     </p>

//                     <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-down">
//                         <Link
//                             to="/movie"
//                             className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
//                         >
//                             <span className="relative z-10 flex items-center gap-2">
//                                 Browse Movies
//                                 <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
//                                 </svg>
//                             </span>
//                             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </Link>

//                         <Link
//                             to="/about"
//                             className="group px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:border-red-500"
//                         >
//                             About Project
//                         </Link>
//                     </div>
//                 </div>

//                 <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//                     <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//                     </svg>
//                 </div>
//             </section>

//             {/* About Platform Section */}
//             <section className="py-20 px-4">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="grid lg:grid-cols-2 gap-12 items-center">
//                         <div className="relative group">
//                             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
//                             <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 backdrop-blur-sm">
//                                 <div className="flex items-center gap-2 mb-6">
//                                     <div className="w-3 h-3 rounded-full bg-red-600"></div>
//                                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
//                                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
//                                 </div>
//                                 <div className="space-y-4">
//                                     <div className="flex items-center gap-3">
//                                         <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">⚛️</div>
//                                         <span className="text-gray-300">React 18</span>
//                                     </div>
//                                     <div className="flex items-center gap-3">
//                                         <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🧭</div>
//                                         <span className="text-gray-300">React Router v6</span>
//                                     </div>
//                                     <div className="flex items-center gap-3">
//                                         <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🎨</div>
//                                         <span className="text-gray-300">Tailwind CSS</span>
//                                     </div>
//                                     <div className="flex items-center gap-3">
//                                         <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🎬</div>
//                                         <span className="text-gray-300">OMDb API</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div>
//                             <h2 className="text-4xl md:text-5xl font-bold mb-6">
//                                 <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                                     About The Platform
//                                 </span>
//                             </h2>
//                             <p className="text-gray-300 text-lg leading-relaxed mb-6">
//                                 This Netflix Clone is a modern streaming platform built to demonstrate
//                                 professional frontend development skills. Powered by React, React Router,
//                                 and Tailwind CSS, it integrates with the OMDb API to deliver real-time
//                                 movie data, search functionality, and detailed movie information.
//                             </p>
//                             <p className="text-gray-400 leading-relaxed">
//                                 Every component is crafted with attention to detail, featuring smooth
//                                 animations, responsive design, and a premium user interface that rivals
//                                 professional streaming platforms.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Features Section */}
//             <section className="py-20 px-4 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent">
//                 <div className="max-w-7xl mx-auto">
//                     <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                         <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                             Premium Features
//                         </span>
//                     </h2>
//                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//                         {features.map((feature, index) => (
//                             <div
//                                 key={index}
//                                 className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20"
//                             >
//                                 <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                                 <div className="relative z-10">
//                                     <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
//                                         {feature.icon}
//                                     </div>
//                                     <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-500 transition-colors">
//                                         {feature.title}
//                                     </h3>
//                                     <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
//                                         {feature.description}
//                                     </p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Trending Section */}
//             <section className="py-20 px-4">
//                 <div className="max-w-7xl mx-auto">
//                     <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                         <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                             Trending Now
//                         </span>
//                     </h2>
//                     <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
//                         {trendingMovies.map((movie, index) => (
//                             <div
//                                 key={index}
//                                 className="flex-shrink-0 w-64 snap-center group cursor-pointer"
//                             >
//                                 <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 transition-all duration-500 group-hover:border-red-600/50 group-hover:transform group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-red-500/20">
//                                     <div className="aspect-[2/3] bg-gradient-to-br from-red-900/50 to-gray-900 flex flex-col items-center justify-center p-6 relative">
//                                         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
//                                         <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">🎬</div>
//                                         <h3 className="text-xl font-bold mb-2 relative z-10 text-center group-hover:text-red-500 transition-colors">
//                                             {movie.title}
//                                         </h3>
//                                         <div className="flex gap-4 text-sm relative z-10">
//                                             <span className="text-yellow-400">⭐ {movie.rating}</span>
//                                             <span className="text-gray-400">{movie.year}</span>
//                                         </div>
//                                         <span className="mt-3 px-3 py-1 bg-red-600/20 text-red-500 rounded-full text-sm relative z-10">
//                                             {movie.genre}
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Subscription Plans Section */}
//             <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
//                 <div className="absolute inset-0">
//                     <div className="absolute top-10 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
//                     <div className="absolute bottom-10 left-10 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
//                 </div>

//                 <div className="relative z-10 max-w-7xl mx-auto">
//                     <div className="text-center mb-16">
//                         <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-6">
//                             <span>💎</span>
//                             <span className="font-semibold tracking-wider">Choose Your Plan</span>
//                         </div>
//                         <h2 className="text-4xl md:text-5xl font-bold mb-6">
//                             <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                                 Subscription Plans
//                             </span>
//                         </h2>
//                         <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
//                             Choose the perfect plan for your entertainment needs. Watch on your favorite
//                             devices with stunning quality. Cancel anytime.
//                         </p>
//                     </div>

//                     <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//                         {subscriptionPlans.map((plan, index) => (
//                             <div
//                                 key={index}
//                                 className={`group relative bg-gradient-to-br from-gray-900 to-black border rounded-3xl p-8 transition-all duration-500 hover:transform hover:-translate-y-4 ${plan.popular
//                                         ? 'border-red-600/50 shadow-2xl shadow-red-500/20'
//                                         : 'border-gray-800 hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-500/20'
//                                     }`}
//                             >
//                                 {plan.popular && (
//                                     <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-red-500/50">
//                                         Most Popular
//                                     </div>
//                                 )}

//                                 <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//                                 <div className="relative z-10">
//                                     <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-red-500' : 'text-white'}`}>
//                                         {plan.name}
//                                     </h3>

//                                     <div className="mb-6">
//                                         <span className="text-5xl font-black bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                                             {plan.price}
//                                         </span>
//                                         <span className="text-gray-500 text-lg">/mo</span>
//                                     </div>

//                                     <div className="flex gap-4 mb-6">
//                                         <div className="flex items-center gap-1.5 bg-gray-800/50 px-3 py-1.5 rounded-full">
//                                             <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
//                                                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//                                             </svg>
//                                             <span className="text-gray-300 text-sm">{plan.quality}</span>
//                                         </div>
//                                         <div className="flex items-center gap-1.5 bg-gray-800/50 px-3 py-1.5 rounded-full">
//                                             <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
//                                                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
//                                             </svg>
//                                             <span className="text-gray-300 text-sm">{plan.devices}</span>
//                                         </div>
//                                     </div>

//                                     <ul className="space-y-3 mb-8">
//                                         {plan.features.map((feature, idx) => (
//                                             <li key={idx} className="flex items-center gap-3 text-gray-400">
//                                                 <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                                 </svg>
//                                                 <span className="text-sm">{feature}</span>
//                                             </li>
//                                         ))}
//                                     </ul>

//                                     <button
//                                         className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${plan.popular
//                                                 ? 'bg-gradient-to-r from-red-600 to-red-800 text-white hover:shadow-lg hover:shadow-red-500/50'
//                                                 : 'bg-gray-800 text-white hover:bg-red-600 border border-gray-700 hover:border-red-600'
//                                             }`}
//                                     >
//                                         Get Started
//                                     </button>

//                                     <p className="text-center text-gray-600 text-xs mt-3">
//                                         No commitments • Cancel anytime
//                                     </p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     <div className="mt-12 text-center">
//                         <p className="text-gray-500 text-sm">
//                             All plans include a 30-day money-back guarantee.
//                             <span className="text-red-500 ml-1 cursor-pointer hover:text-red-400 transition-colors">Terms & Conditions apply.</span>
//                         </p>
//                     </div>
//                 </div>
//             </section>

//             {/* Stats Section */}
//             <section ref={statsRef} className="py-20 px-4 bg-black">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
//                                 {stats.movies.toLocaleString()}+
//                             </div>
//                             <div className="text-gray-400 group-hover:text-red-500 transition-colors">Movies</div>
//                         </div>
//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
//                                 {stats.genres}+
//                             </div>
//                             <div className="text-gray-400 group-hover:text-red-500 transition-colors">Genres</div>
//                         </div>
//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
//                                 {stats.availability}%
//                             </div>
//                             <div className="text-gray-400 group-hover:text-red-500 transition-colors">Availability</div>
//                         </div>
//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
//                                 {stats.entertainment}%
//                             </div>
//                             <div className="text-gray-400 group-hover:text-red-500 transition-colors">Entertainment</div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Developer Journey Section */}
//             <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
//                 <div className="max-w-5xl mx-auto">
//                     <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                         <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                             Developer Journey
//                         </span>
//                     </h2>
//                     <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//                         {journeySteps.map((step, index) => (
//                             <div key={index} className="flex flex-col items-center flex-1">
//                                 <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-3`}>
//                                     {step.tech}
//                                 </div>
//                                 {index < journeySteps.length - 1 && (
//                                     <div className="hidden md:block w-full h-0.5 bg-gradient-to-r from-red-600 to-red-800 mt-12 -mr-4 relative">
//                                         <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full"></div>
//                                     </div>
//                                 )}
//                                 {index < journeySteps.length - 1 && (
//                                     <div className="md:hidden w-0.5 h-12 bg-gradient-to-b from-red-600 to-red-800 my-2"></div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Developer Section */}
//             <section className="py-20 px-4 bg-black">
//                 <div className="max-w-4xl mx-auto">
//                     <div className="relative group">
//                         <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
//                         <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm transition-all duration-500">
//                             <div className="flex flex-col md:flex-row items-center gap-8">
//                                 <div className="flex-shrink-0">
//                                     <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-5xl shadow-2xl shadow-red-500/50 group-hover:scale-110 transition-transform duration-500">
//                                         👨‍💻
//                                     </div>
//                                 </div>
//                                 <div>
//                                     <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                                         Krish Koshti
//                                     </h3>
//                                     <p className="text-gray-400 mb-4">Frontend Developer</p>
//                                     <p className="text-gray-300 leading-relaxed">
//                                         Passionate frontend developer currently learning React and building
//                                         modern web applications. This Netflix Clone project demonstrates
//                                         API integration, React Router, responsive UI development,
//                                         component-based architecture, and modern frontend practices.
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Call To Action Section */}
//             <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <div className="relative">
//                         <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent blur-3xl rounded-full"></div>
//                         <h2 className="text-4xl md:text-6xl font-bold mb-6 relative">
//                             <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
//                                 Ready To Explore Movies?
//                             </span>
//                         </h2>
//                         <p className="text-xl text-gray-300 mb-10 relative max-w-2xl mx-auto">
//                             Dive into our extensive collection of movies and discover your next
//                             favorite film. Start your cinematic journey now!
//                         </p>
//                         <Link
//                             to="/movie"
//                             className="group relative inline-flex px-10 py-5 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50"
//                         >
//                             <span className="relative z-10 flex items-center gap-3">
//                                 Start Browsing
//                                 <span className="text-2xl group-hover:animate-bounce">🍿</span>
//                             </span>
//                             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </Link>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };


import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
    const [stats, setStats] = useState({
        movies: 0,
        genres: 0,
        availability: 0,
        entertainment: 0
    });

    const [animatedStats, setAnimatedStats] = useState(false);
    const statsRef = useRef(null);

    // Carousel state
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const carouselIntervalRef = useRef(null);

    const trendingMovies = [
        { title: "Inception", year: "2010", rating: "8.8", genre: "Sci-Fi", image: "🎬" },
        { title: "The Dark Knight", year: "2008", rating: "9.0", genre: "Action", image: "🦇" },
        { title: "Interstellar", year: "2014", rating: "8.6", genre: "Sci-Fi", image: "🚀" },
        { title: "Parasite", year: "2019", rating: "8.5", genre: "Thriller", image: "🏠" },
        { title: "The Matrix", year: "1999", rating: "8.7", genre: "Sci-Fi", image: "💊" },
        { title: "Pulp Fiction", year: "1994", rating: "8.9", genre: "Crime", image: "🔫" }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % trendingMovies.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + trendingMovies.length) % trendingMovies.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Auto-play functionality
    useEffect(() => {
        if (isAutoPlaying) {
            carouselIntervalRef.current = setInterval(() => {
                nextSlide();
            }, 5000);
        }
        return () => {
            if (carouselIntervalRef.current) {
                clearInterval(carouselIntervalRef.current);
            }
        };
    }, [isAutoPlaying, currentSlide]);

    const pauseAutoPlay = () => {
        setIsAutoPlaying(false);
        if (carouselIntervalRef.current) {
            clearInterval(carouselIntervalRef.current);
        }
        // Resume auto-play after 10 seconds of inactivity
        setTimeout(() => {
            setIsAutoPlaying(true);
        }, 10000);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !animatedStats) {
                    setAnimatedStats(true);
                    animateStats();
                }
            },
            { threshold: 0.5 }
        );

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => observer.disconnect();
    }, [animatedStats]);

    const animateStats = () => {
        const targets = { movies: 10000, genres: 100, availability: 100, entertainment: 100 };
        const duration = 2000;
        const startTime = Date.now();

        const updateStats = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            setStats({
                movies: Math.floor(progress * targets.movies),
                genres: Math.floor(progress * targets.genres),
                availability: Math.floor(progress * targets.availability),
                entertainment: Math.floor(progress * targets.entertainment)
            });

            if (progress < 1) {
                requestAnimationFrame(updateStats);
            }
        };

        requestAnimationFrame(updateStats);
    };

    const features = [
        { icon: "🔍", title: "Search Movies", description: "Powerful search functionality to find any movie instantly" },
        { icon: "🎬", title: "Movie Details", description: "Comprehensive movie information at your fingertips" },
        { icon: "⭐", title: "Ratings & Information", description: "Detailed ratings and movie metadata from OMDb API" },
        { icon: "⚡", title: "Fast Performance", description: "Optimized loading and smooth user experience" },
        { icon: "📱", title: "Responsive Design", description: "Seamless experience across all devices" },
        { icon: "🧭", title: "Smooth Navigation", description: "Intuitive routing with React Router" }
    ];

    const journeySteps = [
        { tech: "HTML", gradient: "from-orange-500 to-red-600" },
        { tech: "CSS", gradient: "from-blue-500 to-indigo-600" },
        { tech: "JavaScript", gradient: "from-yellow-500 to-orange-600" },
        { tech: "React", gradient: "from-cyan-500 to-blue-600" },
        { tech: "Netflix Clone 🚀", gradient: "from-red-600 to-red-800" }
    ];

    const subscriptionPlans = [
        {
            name: "Basic",
            price: "₹199",
            quality: "720p",
            devices: "1 Device",
            features: ["Unlimited Movies & TV Shows", "Watch on Mobile", "Cancel Anytime", "First Month Free"],
            popular: false
        },
        {
            name: "Standard",
            price: "₹499",
            quality: "1080p",
            devices: "2 Devices",
            features: ["Unlimited Movies & TV Shows", "Watch on Any Device", "HD Available", "Cancel Anytime", "First Month Free"],
            popular: true
        },
        {
            name: "Premium",
            price: "₹799",
            quality: "4K+HDR",
            devices: "4 Devices",
            features: ["Unlimited Movies & TV Shows", "Watch on Any Device", "Ultra HD Available", "Spatial Audio", "Cancel Anytime", "First Month Free"],
            popular: false
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
                    <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                        <div className="absolute top-40 right-10 w-72 h-72 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-1000"></div>
                        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-red-700 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-500"></div>
                    </div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
                    <div className="mb-8 animate-fade-in-down">
                        <span className="inline-block px-6 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-sm font-semibold tracking-wider shadow-lg shadow-red-500/50">
                            Built by Krish Koshti
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-down">
                        <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                            Unlimited Movies,
                        </span>
                        <br />
                        <span className="text-red-600">TV Shows &</span>
                        <br />
                        <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                            Entertainment
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-down">
                        Discover a world of entertainment with our Netflix-inspired platform.
                        Search millions of movies, explore detailed information, and experience
                        a premium streaming interface built with modern web technologies.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-down">
                        <Link
                            to="/movie"
                            className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Browse Movies
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>

                        <Link
                            to="/about"
                            className="group px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:border-red-500"
                        >
                            About Project
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* About Platform Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                            <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-3 h-3 rounded-full bg-red-600"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">⚛️</div>
                                        <span className="text-gray-300">React 18</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🧭</div>
                                        <span className="text-gray-300">React Router v6</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🎨</div>
                                        <span className="text-gray-300">Tailwind CSS</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">🎬</div>
                                        <span className="text-gray-300">OMDb API</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                    About The Platform
                                </span>
                            </h2>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                This Netflix Clone is a modern streaming platform built to demonstrate
                                professional frontend development skills. Powered by React, React Router,
                                and Tailwind CSS, it integrates with the OMDb API to deliver real-time
                                movie data, search functionality, and detailed movie information.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Every component is crafted with attention to detail, featuring smooth
                                animations, responsive design, and a premium user interface that rivals
                                professional streaming platforms.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            Premium Features
                        </span>
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative z-10">
                                    <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-500 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trending Section - Carousel */}
            <section className="py-20 px-4 bg-gradient-to-b from-black via-gray-900/30 to-black">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                Trending Now
                            </span>
                        </h2>
                        <p className="text-gray-400">🎬 Most watched movies this week</p>
                    </div>

                    {/* Carousel Container */}
                    <div
                        className="relative group"
                        onMouseEnter={pauseAutoPlay}
                        onMouseLeave={() => setIsAutoPlaying(true)}
                    >
                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-red-600/80 text-white p-3 rounded-r-xl backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 -ml-2 hover:scale-110"
                            aria-label="Previous slide"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <button
                            onClick={nextSlide}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-red-600/80 text-white p-3 rounded-l-xl backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 -mr-2 hover:scale-110"
                            aria-label="Next slide"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Carousel Slides */}
                        <div className="overflow-hidden rounded-2xl">
                            <div
                                className="flex transition-transform duration-700 ease-out"
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {trendingMovies.map((movie, index) => (
                                    <div
                                        key={index}
                                        className="w-full flex-shrink-0 px-4"
                                    >
                                        <div className="relative group/card">
                                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-2xl opacity-30 group-hover/card:opacity-50 transition-opacity"></div>
                                            <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl overflow-hidden transition-all duration-500 group-hover/card:border-red-600/50 group-hover/card:transform group-hover/card:scale-105">
                                                <div className="grid md:grid-cols-2 gap-6 p-8">
                                                    {/* Left side - Movie Info */}
                                                    <div className="flex flex-col justify-center space-y-4">
                                                        <div className="flex items-center gap-2">
                                                            <span className="px-3 py-1 bg-red-600/20 text-red-500 rounded-full text-sm font-semibold">
                                                                #{index + 1} Trending
                                                            </span>
                                                            <span className="text-yellow-400 flex items-center gap-1">
                                                                ⭐ {movie.rating}
                                                            </span>
                                                        </div>
                                                        <h3 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                                            {movie.title}
                                                        </h3>
                                                        <div className="flex gap-4 text-gray-400">
                                                            <span>📅 {movie.year}</span>
                                                            <span>🎭 {movie.genre}</span>
                                                        </div>
                                                        <p className="text-gray-300 leading-relaxed">
                                                            Experience the cinematic masterpiece that took the world by storm.
                                                            {movie.title} has been praised by critics and audiences alike for its
                                                            groundbreaking storytelling and visual excellence.
                                                        </p>
                                                        <Link
                                                            to="/movie"
                                                            className="inline-flex items-center gap-2 text-red-500 font-semibold hover:gap-3 transition-all"
                                                        >
                                                            Watch Now
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                            </svg>
                                                        </Link>
                                                    </div>

                                                    {/* Right side - Movie Icon/Poster */}
                                                    <div className="flex items-center justify-center">
                                                        <div className="relative">
                                                            <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-red-600/20 to-red-800/20 flex items-center justify-center text-7xl md:text-8xl transform rotate-6 group-hover/card:rotate-12 transition-transform duration-500">
                                                                {movie.image}
                                                            </div>
                                                            <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-2xl shadow-lg">
                                                                🎥
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dots Indicator */}
                        <div className="flex justify-center gap-2 mt-8">
                            {trendingMovies.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`transition-all duration-300 rounded-full ${currentSlide === index
                                            ? 'w-8 h-2 bg-red-600'
                                            : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                        {/* Auto-play indicator */}
                        <div className="text-center mt-4">
                            <span className="text-xs text-gray-500 flex items-center justify-center gap-2">
                                <span className={`inline-block w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></span>
                                {isAutoPlaying ? 'Auto-playing • Hover to pause' : 'Paused • Click play to resume'}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Subscription Plans Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 left-10 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-6">
                            <span>💎</span>
                            <span className="font-semibold tracking-wider">Choose Your Plan</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Subscription Plans
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
                            Choose the perfect plan for your entertainment needs. Watch on your favorite
                            devices with stunning quality. Cancel anytime.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {subscriptionPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`group relative bg-gradient-to-br from-gray-900 to-black border rounded-3xl p-8 transition-all duration-500 hover:transform hover:-translate-y-4 ${plan.popular
                                    ? 'border-red-600/50 shadow-2xl shadow-red-500/20'
                                    : 'border-gray-800 hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-500/20'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-red-500/50">
                                        Most Popular
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative z-10">
                                    <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-red-500' : 'text-white'}`}>
                                        {plan.name}
                                    </h3>

                                    <div className="mb-6">
                                        <span className="text-5xl font-black bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                            {plan.price}
                                        </span>
                                        <span className="text-gray-500 text-lg">/mo</span>
                                    </div>

                                    <div className="flex gap-4 mb-6">
                                        <div className="flex items-center gap-1.5 bg-gray-800/50 px-3 py-1.5 rounded-full">
                                            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-gray-300 text-sm">{plan.quality}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-gray-800/50 px-3 py-1.5 rounded-full">
                                            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-gray-300 text-sm">{plan.devices}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-3 mb-8">
                                        {plan.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-gray-400">
                                                <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${plan.popular
                                            ? 'bg-gradient-to-r from-red-600 to-red-800 text-white hover:shadow-lg hover:shadow-red-500/50'
                                            : 'bg-gray-800 text-white hover:bg-red-600 border border-gray-700 hover:border-red-600'
                                            }`}
                                    >
                                        Get Started
                                    </button>

                                    <p className="text-center text-gray-600 text-xs mt-3">
                                        No commitments • Cancel anytime
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-gray-500 text-sm">
                            All plans include a 30-day money-back guarantee.
                            <span className="text-red-500 ml-1 cursor-pointer hover:text-red-400 transition-colors">Terms & Conditions apply.</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="py-20 px-4 bg-black">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
                                {stats.movies.toLocaleString()}+
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Movies</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
                                {stats.genres}+
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Genres</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
                                {stats.availability}%
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Availability</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-2">
                                {stats.entertainment}%
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Entertainment</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Developer Journey Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            Developer Journey
                        </span>
                    </h2>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {journeySteps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center flex-1">
                                <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-3`}>
                                    {step.tech}
                                </div>
                                {index < journeySteps.length - 1 && (
                                    <div className="hidden md:block w-full h-0.5 bg-gradient-to-r from-red-600 to-red-800 mt-12 -mr-4 relative">
                                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full"></div>
                                    </div>
                                )}
                                {index < journeySteps.length - 1 && (
                                    <div className="md:hidden w-0.5 h-12 bg-gradient-to-b from-red-600 to-red-800 my-2"></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Developer Section */}
            <section className="py-20 px-4 bg-black">
                <div className="max-w-4xl mx-auto">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm transition-all duration-500">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-shrink-0">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-5xl shadow-2xl shadow-red-500/50 group-hover:scale-110 transition-transform duration-500">
                                        👨‍💻
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                        Krish Koshti
                                    </h3>
                                    <p className="text-gray-400 mb-4">Frontend Developer</p>
                                    <p className="text-gray-300 leading-relaxed">
                                        Passionate frontend developer currently learning React and building
                                        modern web applications. This Netflix Clone project demonstrates
                                        API integration, React Router, responsive UI development,
                                        component-based architecture, and modern frontend practices.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call To Action Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent blur-3xl rounded-full"></div>
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 relative">
                            <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                                Ready To Explore Movies?
                            </span>
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 relative max-w-2xl mx-auto">
                            Dive into our extensive collection of movies and discover your next
                            favorite film. Start your cinematic journey now!
                        </p>
                        <Link
                            to="/movie"
                            className="group relative inline-flex px-10 py-5 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                Start Browsing
                                <span className="text-2xl group-hover:animate-bounce">🍿</span>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};
