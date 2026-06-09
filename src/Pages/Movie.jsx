import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Card } from "../Components/UI/Card";

export const Movie = () => {
    const moviesData = useLoaderData();
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);

    const displayMovies = searchResults || moviesData;

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;

        setIsSearching(true);
        try {
            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&s=${searchTerm}`
            );
            const data = await response.json();
            if (data.Response === "True") {
                setSearchResults(data);
            } else {
                setSearchResults({ Search: [] });
            }
        } catch (error) {
            console.log(error);
            setSearchResults({ Search: [] });
        } finally {
            setIsSearching(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const clearSearch = () => {
        setSearchTerm("");
        setSearchResults(null);
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-black px-6 py-10">
            {/* Background Glow Effects */}
            <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl animate-pulse"></div>
            <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-red-800/10 blur-3xl animate-pulse" style={{ animationDelay: '500ms' }}></div>

            <div className="relative z-10 mx-auto max-w-7xl">
                {/* Hero Section */}
                <div className="mb-16 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-600/50 bg-red-600/10 backdrop-blur-sm px-4 py-2 text-sm text-red-500 animate-pulse">
                        <span className="text-lg">🚀</span>
                        <span className="font-semibold tracking-wider">Built by Krish Koshti</span>
                    </div>

                    <h1 className="mt-8 text-5xl font-black text-white md:text-7xl lg:text-8xl">
                        <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                            Netflix
                        </span>
                        <span className="block mt-2 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                            Movie Library
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400 leading-relaxed">
                        Discover blockbuster movies, timeless classics, hidden gems,
                        and detailed movie information powered by the OMDb API.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-10 flex justify-center">
                    <div className="flex w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900 to-black shadow-2xl hover:border-red-600/50 transition-all duration-300">
                        <input
                            type="text"
                            placeholder="Search movies, series, actors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full bg-transparent px-6 py-5 text-white outline-none placeholder:text-gray-500 text-lg"
                        />

                        {searchResults && (
                            <button
                                onClick={clearSearch}
                                className="px-4 text-gray-400 hover:text-white transition-colors duration-300"
                            >
                                ✕
                            </button>
                        )}

                        <button
                            onClick={handleSearch}
                            disabled={isSearching}
                            className="group relative bg-gradient-to-r from-red-600 to-red-800 px-8 font-semibold text-white transition-all duration-300 hover:from-red-700 hover:to-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSearching ? (
                                    <span className="animate-spin">⏳</span>
                                ) : (
                                    <span>🔍</span>
                                )}
                                {isSearching ? "Searching..." : "Search"}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Search Results Info */}
                {searchResults && (
                    <div className="mb-10 text-center">
                        <p className="text-gray-400">
                            {searchResults.Search?.length > 0
                                ? `Found ${searchResults.Search.length} results for "${searchTerm}"`
                                : `No results found for "${searchTerm}"`
                            }
                        </p>
                        <p className="text-gray-600 text-sm mt-1">
                            Showing all movies • <button onClick={clearSearch} className="text-red-500 hover:text-red-400 underline transition-colors">Clear search</button>
                        </p>
                    </div>
                )}

                {/* Stats */}
                <div className="mb-14 flex justify-center">
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900 to-black backdrop-blur-sm px-8 py-4 group-hover:border-red-600/50 transition-all duration-300">
                            <span className="text-gray-400">Movies Available:</span>
                            <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                {displayMovies?.Search?.length || 0}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Quick Info Cards */}
                <div className="mb-16 grid gap-6 md:grid-cols-3">
                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🎬</div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">Huge Collection</h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Explore movies from multiple genres and eras.</p>
                        </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">⭐</div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">Detailed Information</h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Ratings, release dates, genres and cast details.</p>
                        </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">⚡</div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">Fast Experience</h3>
                            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Built with React for smooth navigation.</p>
                        </div>
                    </div>
                </div>

                {/* Section Heading */}
                <div className="mb-10 flex items-center justify-between">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                            {searchResults ? "Search Results" : "Trending Movies"}
                        </span>
                    </h2>
                    <span className="text-gray-500 text-sm border border-gray-800 px-4 py-2 rounded-full bg-gray-900/50 backdrop-blur-sm">
                        Powered by OMDb API
                    </span>
                </div>

                {/* Movies Grid */}
                {displayMovies?.Search?.length > 0 ? (
                    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {displayMovies.Search.map((curmovie) => (
                            <Card key={curmovie.imdbID} curmovie={curmovie} />
                        ))}
                    </ul>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-6">🎬</div>
                        <h3 className="text-3xl font-bold text-white mb-4">No Movies Found</h3>
                        <p className="text-gray-400 text-lg">
                            {searchResults
                                ? "Try searching with a different keyword"
                                : "No movies available at the moment"}
                        </p>
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="mt-24 text-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent blur-3xl rounded-full"></div>
                    <h2 className="text-4xl md:text-5xl font-bold relative">
                        <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                            Endless Entertainment Awaits
                        </span>
                        <span className="text-3xl ml-3 animate-bounce inline-block">🍿</span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-gray-400 text-lg leading-relaxed relative">
                        Explore, discover and enjoy movies from around the world
                        with detailed insights and ratings.
                    </p>
                </div>
            </div>
        </section>
    );
};