import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export const MovieDetails = () => {
    const { movieID } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getMovieDetails = async () => {
            try {
                const response = await fetch(
                    `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&i=${movieID}`
                );
                const data = await response.json();
                setMovie(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        getMovieDetails();
    }, [movieID]);

    if (loading) {
        return (
            <section className="bg-black min-h-screen flex flex-col justify-center items-center">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 blur-2xl opacity-20 animate-pulse"></div>
                </div>
                <p className="mt-6 text-gray-400 text-lg animate-pulse">Loading movie details...</p>
            </section>
        );
    }

    if (!movie || movie.Response === "False") {
        return (
            <section className="bg-black min-h-screen flex flex-col justify-center items-center px-6">
                <div className="text-8xl mb-8">🎬</div>
                <h1 className="text-4xl md:text-5xl font-bold text-red-500 mb-4 text-center">
                    Movie Not Found
                </h1>
                <p className="text-gray-400 text-lg mb-8 text-center">
                    The movie you're looking for doesn't exist or has been removed.
                </p>
                <Link
                    to="/movie"
                    className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        ← Back to Movies
                    </span>
                </Link>
            </section>
        );
    }

    const {
        Poster,
        Title,
        Year,
        Genre,
        Plot,
        Actors,
        Director,
        Runtime,
        imdbRating,
        Rated,
        Released,
        Country,
        Language,
        Awards,
        BoxOffice
    } = movie;

    return (
        <section className="relative min-h-screen bg-black px-6 py-10 text-white overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-800/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Back Button */}
                <Link
                    to="/movie"
                    className="group inline-flex items-center gap-2 mb-10 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-red-500 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                >
                    <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Movies
                </Link>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Poster Section */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative">
                            <img
                                src={Poster}
                                alt={Title}
                                className="w-full rounded-2xl shadow-2xl border border-gray-800 group-hover:border-red-600/50 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-2xl opacity-60"></div>

                            {/* Rating Badge */}
                            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm border border-red-600/50 px-4 py-2 rounded-xl">
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-2xl">⭐</span>
                                    <span className="text-2xl font-bold text-white">{imdbRating}</span>
                                    <span className="text-gray-400 text-sm">/10</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Details Section */}
                    <div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
                            <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                                {Title}
                            </span>
                        </h1>

                        {/* Genre Tags */}
                        <div className="flex flex-wrap gap-3 mb-8">
                            {Genre?.split(", ").map((genre) => (
                                <span
                                    key={genre}
                                    className="px-4 py-2 bg-gradient-to-br from-red-600/20 to-transparent border border-red-600/30 rounded-full text-sm font-semibold text-red-500 hover:bg-red-600/30 transition-all duration-300"
                                >
                                    {genre}
                                </span>
                            ))}
                        </div>

                        {/* Movie Info Cards */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-4 hover:border-red-600/50 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Year</p>
                                <p className="text-white font-bold text-lg">{Year}</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-4 hover:border-red-600/50 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Runtime</p>
                                <p className="text-white font-bold text-lg">{Runtime}</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-4 hover:border-red-600/50 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Rated</p>
                                <p className="text-white font-bold text-lg">{Rated}</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-4 hover:border-red-600/50 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Released</p>
                                <p className="text-white font-bold text-lg">{Released}</p>
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="space-y-5 mb-8">
                            <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Director</p>
                                <p className="text-white font-semibold text-lg">{Director}</p>
                            </div>
                            <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Actors</p>
                                <p className="text-white font-semibold text-lg">{Actors}</p>
                            </div>
                            <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Country</p>
                                <p className="text-white font-semibold text-lg">{Country}</p>
                            </div>
                            <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                <p className="text-gray-500 text-sm mb-1">Language</p>
                                <p className="text-white font-semibold text-lg">{Language}</p>
                            </div>
                            {Awards && Awards !== "N/A" && (
                                <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                    <p className="text-gray-500 text-sm mb-1">Awards</p>
                                    <p className="text-yellow-400 font-semibold text-lg">{Awards}</p>
                                </div>
                            )}
                            {BoxOffice && BoxOffice !== "N/A" && (
                                <div className="group hover:transform hover:translate-x-2 transition-all duration-300">
                                    <p className="text-gray-500 text-sm mb-1">Box Office</p>
                                    <p className="text-green-400 font-semibold text-lg">{BoxOffice}</p>
                                </div>
                            )}
                        </div>

                        {/* Plot Section */}
                        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-red-600/50 transition-all duration-300">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-red-600">📖</span>
                                <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">Plot Summary</span>
                            </h2>
                            <p className="text-gray-300 leading-8 text-lg">
                                {Plot}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mt-8">
                            <Link
                                to="/movie"
                                className="group relative flex-1 px-6 py-4 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 text-center"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    ← Back to Browse
                                </span>
                            </Link>
                            <a
                                href={`https://www.imdb.com/title/${movieID}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex-1 px-6 py-4 bg-yellow-500 hover:bg-yellow-600 rounded-xl font-bold text-black text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50 text-center"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    IMDb Page ↗
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};