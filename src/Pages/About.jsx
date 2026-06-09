// import React, { useEffect, useState, useRef } from "react";
// import { Link } from "react-router-dom";

// export const About = () => {
//     const [animatedStats, setAnimatedStats] = useState(false);
//     const [stats, setStats] = useState({
//         countries: 0,
//         members: 0,
//         movies: 0,
//         entertainment: 0
//     });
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
//         const targets = { countries: 190, members: 260, movies: 10000, entertainment: 100 };
//         const duration = 2000;
//         const startTime = Date.now();

//         const updateStats = () => {
//             const elapsed = Date.now() - startTime;
//             const progress = Math.min(elapsed / duration, 1);

//             setStats({
//                 countries: Math.floor(progress * targets.countries),
//                 members: Math.floor(progress * targets.members),
//                 movies: Math.floor(progress * targets.movies),
//                 entertainment: Math.floor(progress * targets.entertainment)
//             });

//             if (progress < 1) {
//                 requestAnimationFrame(updateStats);
//             }
//         };

//         requestAnimationFrame(updateStats);
//     };

//     const genres = [
//         { name: "Action", emoji: "💥" },
//         { name: "Comedy", emoji: "😂" },
//         { name: "Drama", emoji: "🎭" },
//         { name: "Sci-Fi", emoji: "🚀" },
//         { name: "Horror", emoji: "👻" },
//         { name: "Thriller", emoji: "🔍" },
//         { name: "Romance", emoji: "💕" },
//         { name: "Adventure", emoji: "🗺️" }
//     ];

//     const timelineSteps = [
//         { year: "1997", event: "Founded in California", icon: "🏢" },
//         { year: "2007", event: "Streaming Launched", icon: "📺" },
//         { year: "2013", event: "First Original Series", icon: "🎬" },
//         { year: "2016", event: "Global Expansion", icon: "🌍" },
//         { year: "2024", event: "250M+ Subscribers", icon: "🚀" }
//     ];

//     return (
//         <div className="bg-black text-white overflow-hidden">

//             {/* Hero Section */}
//             <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
//                 <div className="absolute inset-0">
//                     <div
//                         className="absolute inset-0 bg-cover bg-center opacity-30"
//                         style={{
//                             backgroundImage: "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070')"
//                         }}
//                     ></div>
//                     <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/95 to-black"></div>
//                 </div>

//                 <div className="absolute inset-0">
//                     <div className="absolute top-20 left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20"></div>
//                     <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20" style={{ animationDelay: '1000ms' }}></div>
//                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-700 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20" style={{ animationDelay: '500ms' }}></div>
//                 </div>

//                 <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
//                     <div className="mb-8 animate__animated animate__fadeInDown">
//                         <span className="inline-block px-6 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-sm font-semibold tracking-wider shadow-lg shadow-red-500/50">
//                             Welcome To
//                         </span>
//                     </div>

//                     <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold mb-6 animate__animated animate__fadeInDown">
//                         <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
//                             NETFLIX
//                         </span>
//                     </h1>

//                     <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10 animate__animated animate__fadeInDown">
//                         Stream unlimited movies, TV shows, documentaries, and award-winning originals.
//                         Discover stories that entertain, inspire, and connect people worldwide.
//                     </p>

//                     <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate__animated animate__fadeInDown">
//                         <Link
//                             to="/movie"
//                             className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
//                         >
//                             <span className="relative z-10 flex items-center gap-2">
//                                 Explore Movies
//                                 <span className="text-xl group-hover:animate-bounce">🎬</span>
//                             </span>
//                             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </Link>

//                         <a
//                             href="#story"
//                             className="group px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:border-red-500"
//                         >
//                             Learn More
//                         </a>
//                     </div>
//                 </div>

//                 <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//                     <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//                     </svg>
//                 </div>
//             </div>

//             {/* Story Section */}
//             <div id="story" className="max-w-7xl mx-auto px-6 py-24">
//                 <div className="grid lg:grid-cols-2 gap-16 items-center">
//                     <div className="relative group">
//                         <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
//                         <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-10 backdrop-blur-sm transition-all duration-500">
//                             <div className="flex items-center gap-2 mb-6">
//                                 <div className="w-3 h-3 rounded-full bg-red-600"></div>
//                                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
//                                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
//                             </div>
//                             <h3 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
//                                 Entertainment Without Limits
//                             </h3>
//                             <p className="text-gray-400 leading-relaxed text-lg">
//                                 Watch anywhere. Cancel anytime. Enjoy seamless streaming on TV,
//                                 laptop, tablet, and mobile devices. Your entertainment follows you
//                                 wherever you go.
//                             </p>
//                             <div className="mt-8 flex gap-6">
//                                 <div className="flex-1">
//                                     <div className="text-3xl font-bold text-red-600">4K</div>
//                                     <div className="text-sm text-gray-500">Ultra HD</div>
//                                 </div>
//                                 <div className="flex-1">
//                                     <div className="text-3xl font-bold text-red-600">HDR</div>
//                                     <div className="text-sm text-gray-500">Dolby Vision</div>
//                                 </div>
//                                 <div className="flex-1">
//                                     <div className="text-3xl font-bold text-red-600">5.1</div>
//                                     <div className="text-sm text-gray-500">Surround Sound</div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div>
//                         <h2 className="text-4xl md:text-5xl font-bold mb-6">
//                             <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                                 Our Story
//                             </span>
//                         </h2>

//                         <p className="text-gray-300 leading-relaxed text-lg mb-6">
//                             Netflix changed how people experience entertainment. From blockbuster
//                             movies to binge-worthy series, our platform brings the world's best
//                             stories directly to your screen.
//                         </p>

//                         <p className="text-gray-400 leading-relaxed text-lg mb-8">
//                             Whether you're looking for action-packed adventures, heartwarming dramas,
//                             or thrilling mysteries, Netflix has something for everyone. With personalized
//                             recommendations and a vast library of content, your next favorite show is
//                             just a click away.
//                         </p>

//                         <div className="flex gap-4">
//                             <div className="flex items-center gap-2">
//                                 <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center">📺</div>
//                                 <span className="text-gray-300">Smart TVs</span>
//                             </div>
//                             <div className="flex items-center gap-2">
//                                 <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center">📱</div>
//                                 <span className="text-gray-300">Mobile</span>
//                             </div>
//                             <div className="flex items-center gap-2">
//                                 <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center">💻</div>
//                                 <span className="text-gray-300">Desktop</span>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Timeline Section */}
//             <div className="py-24 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent">
//                 <div className="max-w-7xl mx-auto px-6">
//                     <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                         <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                             Our Journey
//                         </span>
//                     </h2>

//                     <div className="relative">
//                         <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-red-600 via-red-800 to-red-600"></div>

//                         <div className="space-y-12">
//                             {timelineSteps.map((step, index) => (
//                                 <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
//                                     <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
//                                         <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-red-600/50 rounded-2xl p-6 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/10 inline-block">
//                                             <div className="text-3xl mb-2">{step.icon}</div>
//                                             <h3 className="text-2xl font-bold text-red-600 mb-2">{step.year}</h3>
//                                             <p className="text-gray-400">{step.event}</p>
//                                         </div>
//                                     </div>

//                                     <div className="hidden lg:flex w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-full items-center justify-center shadow-lg shadow-red-500/50 z-10">
//                                         <div className="w-3 h-3 bg-white rounded-full"></div>
//                                     </div>

//                                     <div className="flex-1"></div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Features Section */}
//             <div className="max-w-7xl mx-auto px-6 py-24">
//                 <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                     <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                         What Makes Us Different
//                     </span>
//                 </h2>

//                 <div className="grid md:grid-cols-3 gap-8">
//                     <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-10 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
//                         <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                         <div className="relative z-10">
//                             <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🎬</div>
//                             <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors">
//                                 Latest Movies
//                             </h3>
//                             <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
//                                 Discover the newest movie releases and trending blockbusters from around the world.
//                             </p>
//                         </div>
//                     </div>

//                     <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-10 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
//                         <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                         <div className="relative z-10">
//                             <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🔥</div>
//                             <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors">
//                                 Trending Shows
//                             </h3>
//                             <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
//                                 Watch the most popular TV shows and Netflix Originals loved by millions worldwide.
//                             </p>
//                         </div>
//                     </div>

//                     <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-10 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
//                         <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                         <div className="relative z-10">
//                             <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">⭐</div>
//                             <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors">
//                                 Premium Experience
//                             </h3>
//                             <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
//                                 Ad-free streaming with personalized recommendations and unmatched quality.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Stats Section */}
//             <div ref={statsRef} className="relative py-24 bg-gradient-to-br from-gray-900 to-black overflow-hidden">
//                 <div className="absolute inset-0">
//                     <div className="absolute top-10 left-10 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
//                     <div className="absolute bottom-10 right-10 w-64 h-64 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
//                 </div>

//                 <div className="relative z-10 max-w-6xl mx-auto px-6">
//                     <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//                         <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                             Netflix By The Numbers
//                         </span>
//                     </h2>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
//                                 {stats.countries}+
//                             </div>
//                             <div className="text-lg text-gray-400 group-hover:text-red-500 transition-colors">
//                                 Countries
//                             </div>
//                         </div>

//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
//                                 {stats.members}M+
//                             </div>
//                             <div className="text-lg text-gray-400 group-hover:text-red-500 transition-colors">
//                                 Members
//                             </div>
//                         </div>

//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
//                                 {stats.movies.toLocaleString()}+
//                             </div>
//                             <div className="text-lg text-gray-400 group-hover:text-red-500 transition-colors">
//                                 Movies & Shows
//                             </div>
//                         </div>

//                         <div className="text-center group">
//                             <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
//                                 {stats.entertainment}%
//                             </div>
//                             <div className="text-lg text-gray-400 group-hover:text-red-500 transition-colors">
//                                 Entertainment
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Genres Section */}
//             <div className="max-w-7xl mx-auto px-6 py-24">
//                 <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
//                     <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                         Browse By Genre
//                     </span>
//                 </h2>
//                 <p className="text-gray-400 text-center text-lg mb-12 max-w-2xl mx-auto">
//                     Explore our vast collection across multiple genres. Find the perfect movie
//                     for any mood or occasion.
//                 </p>

//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {genres.map((genre) => (
//                         <button
//                             key={genre.name}
//                             className="group relative px-6 py-6 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-red-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 text-left"
//                         >
//                             <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             <div className="relative z-10">
//                                 <span className="text-3xl mb-3 block">{genre.emoji}</span>
//                                 <span className="text-lg font-semibold group-hover:text-red-500 transition-colors">
//                                     {genre.name}
//                                 </span>
//                             </div>
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             {/* Developer Section */}
//             <div className="relative py-24 bg-gradient-to-br from-gray-900 to-black overflow-hidden">
//                 <div className="absolute inset-0">
//                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
//                 </div>

//                 <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
//                     <div className="group relative max-w-2xl mx-auto">
//                         <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
//                         <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-10 backdrop-blur-sm transition-all duration-500">
//                             <div className="text-6xl mb-6">❤️</div>
//                             <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
//                                 Built With Passion
//                             </h2>
//                             <p className="text-gray-400 text-lg leading-relaxed mb-8">
//                                 This Netflix Clone was developed using React JS, React Router, Tailwind CSS,
//                                 and the OMDb API to create a modern movie browsing experience. Every detail
//                                 has been crafted to deliver a premium, production-ready application.
//                             </p>
//                             <div className="inline-block">
//                                 <div className="flex items-center gap-4 justify-center">
//                                     <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-2xl shadow-lg shadow-red-500/50">
//                                         👨‍💻
//                                     </div>
//                                     <div className="text-left">
//                                         <h3 className="text-2xl font-bold text-red-600">
//                                             Krish Koshti
//                                         </h3>
//                                         <p className="text-gray-500">Frontend Developer</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* CTA Section */}
//             <div className="relative py-24 px-6">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <div className="relative">
//                         <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent blur-3xl rounded-full"></div>
//                         <h2 className="text-4xl md:text-6xl font-bold mb-6 relative">
//                             <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
//                                 Ready For Your Next Movie Night?
//                             </span>
//                         </h2>
//                         <p className="text-xl text-gray-400 mb-10 relative max-w-2xl mx-auto">
//                             Explore thousands of movies and discover your next favorite story.
//                             Your cinematic adventure awaits!
//                         </p>
//                         <Link
//                             to="/movie"
//                             className="group relative inline-flex px-10 py-5 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50"
//                         >
//                             <span className="relative z-10 flex items-center gap-3">
//                                 Explore Movies
//                                 <span className="text-2xl group-hover:animate-bounce">🍿</span>
//                             </span>
//                             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </Link>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };




import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

export const About = () => {
    const [animatedStats, setAnimatedStats] = useState(false);
    const [stats, setStats] = useState({
        countries: 0,
        members: 0,
        movies: 0,
        entertainment: 0
    });
    const statsRef = useRef(null);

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
        const targets = { countries: 190, members: 260, movies: 15000, entertainment: 99 };
        const duration = 2000;
        const startTime = Date.now();

        const updateStats = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            setStats({
                countries: Math.floor(progress * targets.countries),
                members: Math.floor(progress * targets.members),
                movies: Math.floor(progress * targets.movies),
                entertainment: Math.floor(progress * targets.entertainment)
            });

            if (progress < 1) {
                requestAnimationFrame(updateStats);
            }
        };

        requestAnimationFrame(updateStats);
    };

    const genres = [
        { name: "Action", emoji: "💥", color: "from-red-600 to-orange-600" },
        { name: "Comedy", emoji: "😂", color: "from-yellow-500 to-orange-500" },
        { name: "Drama", emoji: "🎭", color: "from-purple-600 to-pink-600" },
        { name: "Sci-Fi", emoji: "🚀", color: "from-blue-600 to-cyan-600" },
        { name: "Horror", emoji: "👻", color: "from-gray-700 to-black" },
        { name: "Thriller", emoji: "🔍", color: "from-indigo-600 to-purple-600" },
        { name: "Romance", emoji: "💕", color: "from-pink-500 to-rose-500" },
        { name: "Adventure", emoji: "🗺️", color: "from-green-600 to-emerald-600" }
    ];

    const timelineSteps = [
        { year: "1997", event: "Founded in California", icon: "🏢", description: "Netflix was founded by Reed Hastings and Marc Randolph in Scotts Valley, California" },
        { year: "2007", event: "Streaming Launched", icon: "📺", description: "Revolutionized entertainment by introducing on-demand streaming" },
        { year: "2013", event: "First Original Series", icon: "🎬", description: "House of Cards marked Netflix's entry into original content" },
        { year: "2016", event: "Global Expansion", icon: "🌍", description: "Expanded to 190+ countries worldwide" },
        { year: "2024", event: "Leading Entertainment", icon: "🚀", description: "260M+ subscribers enjoying premium content globally" }
    ];

    const awards = [
        { count: "350+", label: "Awards Won", icon: "🏆" },
        { count: "1000+", label: "Original Productions", icon: "🎬" },
        { count: "50+", label: "Languages", icon: "🌐" },
        { count: "4K+HDR", label: "Ultra HD Quality", icon: "📺" }
    ];

    const teamMembers = [
        { name: "Krish Koshti", role: "Frontend Developer", icon: "👨‍💻", gradient: "from-red-600 to-red-800" },
        { name: "Netflix Team", role: "Content Partners", icon: "🤝", gradient: "from-blue-600 to-cyan-600" },
        { name: "Global Community", role: "260M+ Viewers", icon: "🌍", gradient: "from-green-600 to-emerald-600" }
    ];

    const faqs = [
        { q: "What is Netflix?", a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices." },
        { q: "How much does Netflix cost?", a: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹199 to ₹799 a month." },
        { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app." }
    ];

    return (
        <div className="bg-black text-white overflow-hidden">

            {/* Hero Section */}
            <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{
                            backgroundImage: "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070')"
                        }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/95 to-black"></div>
                </div>

                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20" style={{ animationDelay: '1000ms' }}></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-700 rounded-full mix-blend-multiply filter blur-3xl animate-pulse opacity-20" style={{ animationDelay: '500ms' }}></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
                    <div className="mb-8 animate__animated animate__fadeInDown">
                        <span className="inline-block px-6 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-sm font-semibold tracking-wider shadow-lg shadow-red-500/50">
                            Welcome To
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold mb-6 animate__animated animate__fadeInDown">
                        <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                            NETFLIX
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10 animate__animated animate__fadeInDown">
                        Stream unlimited movies, TV shows, documentaries, and award-winning originals.
                        Discover stories that entertain, inspire, and connect people worldwide.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate__animated animate__fadeInDown">
                        <Link
                            to="/movie"
                            className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Explore Movies
                                <span className="text-xl group-hover:animate-bounce">🎬</span>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>

                        <a
                            href="#story"
                            className="group px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:border-red-500"
                        >
                            Learn More
                        </a>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>

            {/* Story Section */}
            <div id="story" className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-10 backdrop-blur-sm transition-all duration-500">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" style={{ animationDelay: '200ms' }}></div>
                                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '400ms' }}></div>
                            </div>
                            <div className="relative">
                                <div className="absolute -top-4 -right-4 w-20 h-20 bg-red-600/10 rounded-full blur-xl"></div>
                                <h3 className="text-3xl md:text-4xl font-bold text-red-600 mb-6 relative">
                                    Entertainment Without Limits
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    Watch anywhere. Cancel anytime. Enjoy seamless streaming on TV,
                                    laptop, tablet, and mobile devices. Your entertainment follows you
                                    wherever you go.
                                </p>
                                <div className="mt-8 flex gap-6">
                                    <div className="flex-1 text-center p-3 bg-white/5 rounded-xl">
                                        <div className="text-3xl font-bold text-red-600">4K</div>
                                        <div className="text-sm text-gray-500">Ultra HD</div>
                                    </div>
                                    <div className="flex-1 text-center p-3 bg-white/5 rounded-xl">
                                        <div className="text-3xl font-bold text-red-600">HDR</div>
                                        <div className="text-sm text-gray-500">Dolby Vision</div>
                                    </div>
                                    <div className="flex-1 text-center p-3 bg-white/5 rounded-xl">
                                        <div className="text-3xl font-bold text-red-600">5.1</div>
                                        <div className="text-sm text-gray-500">Surround Sound</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-6">
                            <span>📖</span>
                            <span className="font-semibold tracking-wider">Our Story</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                The Netflix Story
                            </span>
                        </h2>

                        <p className="text-gray-300 leading-relaxed text-lg mb-6">
                            Netflix changed how people experience entertainment. From blockbuster
                            movies to binge-worthy series, our platform brings the world's best
                            stories directly to your screen.
                        </p>

                        <p className="text-gray-400 leading-relaxed text-lg mb-8">
                            Whether you're looking for action-packed adventures, heartwarming dramas,
                            or thrilling mysteries, Netflix has something for everyone. With personalized
                            recommendations and a vast library of content, your next favorite show is
                            just a click away.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl backdrop-blur-sm">
                                <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">📺</div>
                                <span className="text-gray-300">Smart TVs</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl backdrop-blur-sm">
                                <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">📱</div>
                                <span className="text-gray-300">Mobile</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl backdrop-blur-sm">
                                <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center text-red-600">💻</div>
                                <span className="text-gray-300">Desktop</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Awards Section */}
            <div className="py-16 px-6 bg-gradient-to-b from-gray-900/30 to-transparent">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                            <span>🏆</span>
                            <span className="font-semibold tracking-wider">Industry Recognition</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Awards & Achievements
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {awards.map((award, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 text-center transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20"
                            >
                                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{award.icon}</div>
                                <div className="text-2xl md:text-3xl font-bold text-red-600 mb-1">{award.count}</div>
                                <div className="text-gray-400 text-sm">{award.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="py-24 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                            <span>⏰</span>
                            <span className="font-semibold tracking-wider">Our Journey</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Evolution of Netflix
                            </span>
                        </h2>
                    </div>

                    <div className="relative">
                        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-red-600 via-red-800 to-red-600"></div>

                        <div className="space-y-12">
                            {timelineSteps.map((step, index) => (
                                <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                                    <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                                        <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-red-600/50 rounded-2xl p-6 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/10 inline-block w-full lg:w-auto">
                                            <div className="text-4xl mb-3">{step.icon}</div>
                                            <h3 className="text-2xl font-bold text-red-600 mb-2">{step.year}</h3>
                                            <h4 className="text-lg font-semibold text-white mb-2">{step.event}</h4>
                                            <p className="text-gray-400 text-sm">{step.description}</p>
                                        </div>
                                    </div>

                                    <div className="hidden lg:flex w-14 h-14 bg-gradient-to-br from-red-600 to-red-800 rounded-full items-center justify-center shadow-lg shadow-red-500/50 z-10">
                                        <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                                    </div>

                                    <div className="flex-1"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                        <span>⭐</span>
                        <span className="font-semibold tracking-wider">Why Choose Us</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold">
                        <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                            What Makes Us Different
                        </span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🎬</div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">
                                Latest Movies
                            </h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed text-sm">
                                Discover the newest movie releases and trending blockbusters from around the world.
                            </p>
                        </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🔥</div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">
                                Trending Shows
                            </h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed text-sm">
                                Watch the most popular TV shows and Netflix Originals loved by millions worldwide.
                            </p>
                        </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">⭐</div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">
                                Premium Experience
                            </h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed text-sm">
                                Ad-free streaming with personalized recommendations and unmatched quality.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div ref={statsRef} className="relative py-24 bg-gradient-to-br from-gray-900 to-black overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1000ms' }}></div>
                </div>

                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                            <span>📊</span>
                            <span className="font-semibold tracking-wider">Global Impact</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Netflix By The Numbers
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
                                {stats.countries}+
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Countries</div>
                        </div>

                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
                                {stats.members}M+
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Members</div>
                        </div>

                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
                                {stats.movies.toLocaleString()}+
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Movies & Shows</div>
                        </div>

                        <div className="text-center group">
                            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent mb-3">
                                {stats.entertainment}%
                            </div>
                            <div className="text-gray-400 group-hover:text-red-500 transition-colors">Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Genres Section */}
            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                        <span>🎭</span>
                        <span className="font-semibold tracking-wider">Explore Categories</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                            Browse By Genre
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Explore our vast collection across multiple genres. Find the perfect movie
                        for any mood or occasion.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {genres.map((genre) => (
                        <button
                            key={genre.name}
                            className={`group relative px-6 py-6 rounded-2xl bg-gradient-to-br ${genre.color} opacity-90 hover:opacity-100 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 text-left`}
                        >
                            <div className="relative z-10">
                                <span className="text-3xl mb-3 block">{genre.emoji}</span>
                                <span className="text-lg font-semibold text-white">
                                    {genre.name}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* FAQ Section */}
            <div className="py-24 bg-gradient-to-b from-gray-900/30 to-transparent">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                            <span>❓</span>
                            <span className="font-semibold tracking-wider">Common Questions</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Frequently Asked Questions
                            </span>
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-red-600/50 rounded-2xl p-6 transition-all duration-500">
                                <h3 className="text-xl font-bold text-red-600 mb-3">{faq.q}</h3>
                                <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-4">
                            <span>👥</span>
                            <span className="font-semibold tracking-wider">Our Community</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Behind The Screens
                            </span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 text-center transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-3xl mb-4 shadow-lg`}>
                                    {member.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                                <p className="text-red-500 text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Developer Section */}
            <div className="relative py-24 bg-gradient-to-br from-gray-900 to-black overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
                    <div className="group relative max-w-2xl mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 group-hover:border-red-600/50 rounded-3xl p-10 backdrop-blur-sm transition-all duration-500">
                            <div className="text-6xl mb-6 animate-bounce">❤️</div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                Built With Passion
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                This Netflix Clone was developed using React JS, React Router, Tailwind CSS,
                                and the OMDb API to create a modern movie browsing experience. Every detail
                                has been crafted to deliver a premium, production-ready application.
                            </p>
                            <div className="inline-block">
                                <div className="flex items-center gap-4 justify-center">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-2xl shadow-lg shadow-red-500/50 animate-pulse">
                                        👨‍💻
                                    </div>
                                    <div className="text-left">
                                        <h3 className="text-2xl font-bold text-red-600">
                                            Krish Koshti
                                        </h3>
                                        <p className="text-gray-500">Frontend Developer</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="relative py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent blur-3xl rounded-full"></div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 mb-6">
                            <span>🎬</span>
                            <span className="font-semibold tracking-wider">Start Watching</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 relative">
                            <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                                Ready For Your Next Movie Night?
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-10 relative max-w-2xl mx-auto">
                            Explore thousands of movies and discover your next favorite story.
                            Your cinematic adventure awaits!
                        </p>
                        <Link
                            to="/movie"
                            className="group relative inline-flex px-10 py-5 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-red-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                Explore Movies
                                <span className="text-2xl group-hover:animate-bounce">🍿</span>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};