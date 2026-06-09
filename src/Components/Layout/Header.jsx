import { useState } from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSignInOpen, setIsSignInOpen] = useState(false);
    const [isSignUpOpen, setIsSignUpOpen] = useState(false);

    const [signInData, setSignInData] = useState({
        email: "",
        password: ""
    });

    const [signUpData, setSignUpData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleSignInChange = (e) => {
        setSignInData({
            ...signInData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignUpChange = (e) => {
        setSignUpData({
            ...signUpData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignInSubmit = (e) => {
        e.preventDefault();
        console.log("Sign In Data:", signInData);
        setIsSignInOpen(false);
        setSignInData({ email: "", password: "" });
    };

    const handleSignUpSubmit = (e) => {
        e.preventDefault();
        if (signUpData.password !== signUpData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        console.log("Sign Up Data:", signUpData);
        setIsSignUpOpen(false);
        setSignUpData({ name: "", email: "", password: "", confirmPassword: "" });
    };

    const switchToSignUp = () => {
        setIsSignInOpen(false);
        setIsSignUpOpen(true);
    };

    const switchToSignIn = () => {
        setIsSignUpOpen(false);
        setIsSignInOpen(true);
    };

    const navLinkStyle = ({ isActive }) =>
        `relative text-lg font-medium transition-all duration-300 ${isActive
            ? "text-red-600"
            : "text-gray-300 hover:text-red-500"
        } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-red-600 after:transition-all after:duration-300 hover:after:w-full ${isActive ? "after:w-full" : ""
        }`;

    return (
        <>
            <header className="relative bg-gradient-to-b from-black via-black to-black/95 backdrop-blur-sm border-b border-gray-800/50 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <NavLink to="/" className="group">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                                <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent group-hover:from-red-500 group-hover:via-red-400 group-hover:to-red-500 transition-all duration-300">
                                    NETFLIX
                                </span>
                            </h1>
                        </NavLink>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:block">
                            <ul className="flex gap-8 text-lg">
                                <li>
                                    <NavLink to="/" end className={navLinkStyle}>
                                        Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/about" className={navLinkStyle}>
                                        About
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/movie" className={navLinkStyle}>
                                        Movies
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/contact" className={navLinkStyle}>
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>
                        </nav>

                        {/* Desktop Auth Buttons */}
                        <div className="hidden lg:flex items-center gap-3">
                            <button
                                onClick={() => setIsSignInOpen(true)}
                                className="group relative px-5 py-2.5 text-gray-300 hover:text-white font-medium transition-all duration-300"
                            >
                                <span className="relative z-10">Sign In</span>
                                <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                            <button
                                onClick={() => setIsSignUpOpen(true)}
                                className="group relative px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-800 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/50"
                            >
                                <span className="relative z-10">Sign Up</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-900 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                        >
                            <div className="relative w-6 h-5">
                                <span className={`absolute left-0 w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'top-2 rotate-45' : 'top-0'}`}></span>
                                <span className={`absolute left-0 w-full h-0.5 bg-current top-2 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                                <span className={`absolute left-0 w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'top-2 -rotate-45' : 'top-4'}`}></span>
                            </div>
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                        <nav className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 backdrop-blur-sm">
                            <ul className="space-y-4">
                                <li>
                                    <NavLink
                                        to="/"
                                        end
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block text-lg font-medium transition-all duration-300 ${isActive ? "text-red-600" : "text-gray-300 hover:text-red-500"
                                            }`
                                        }
                                    >
                                        Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/about"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block text-lg font-medium transition-all duration-300 ${isActive ? "text-red-600" : "text-gray-300 hover:text-red-500"
                                            }`
                                        }
                                    >
                                        About
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/movie"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block text-lg font-medium transition-all duration-300 ${isActive ? "text-red-600" : "text-gray-300 hover:text-red-500"
                                            }`
                                        }
                                    >
                                        Movies
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block text-lg font-medium transition-all duration-300 ${isActive ? "text-red-600" : "text-gray-300 hover:text-red-500"
                                            }`
                                        }
                                    >
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>
                            <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-gray-800">
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsSignInOpen(true);
                                    }}
                                    className="w-full px-5 py-2.5 text-gray-300 hover:text-white font-medium border border-gray-800 rounded-lg hover:border-gray-600 transition-all duration-300"
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsSignUpOpen(true);
                                    }}
                                    className="w-full px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-800 rounded-lg font-semibold hover:from-red-700 hover:to-red-900 transition-all duration-300"
                                >
                                    Sign Up
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Sign In Modal */}
            {isSignInOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSignInOpen(false)}></div>
                    <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 md:p-10 w-full max-w-md shadow-2xl shadow-red-500/20 animate__animated animate__fadeInUp">
                        <button
                            onClick={() => setIsSignInOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="text-center mb-8">
                            <h2 className="text-4xl font-black mb-2">
                                <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                                    NETFLIX
                                </span>
                            </h2>
                            <p className="text-gray-400">Welcome back! Sign in to continue.</p>
                        </div>

                        <form onSubmit={handleSignInSubmit} className="space-y-5">
                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={signInData.email}
                                    onChange={handleSignInChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={signInData.password}
                                    onChange={handleSignInChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                    placeholder="Enter your password"
                                />
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-800 bg-gray-900 text-red-600 focus:ring-red-600/20" />
                                    Remember me
                                </label>
                                <a href="#" className="text-red-500 hover:text-red-400 transition-colors">Forgot password?</a>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 bg-gradient-to-r from-red-600 to-red-800 rounded-xl font-semibold text-white hover:from-red-700 hover:to-red-900 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50"
                            >
                                Sign In
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-400 text-sm">
                                Don't have an account?{' '}
                                <button
                                    onClick={switchToSignUp}
                                    className="text-red-500 hover:text-red-400 font-semibold transition-colors"
                                >
                                    Sign Up
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Sign Up Modal - Clean version without slider */}
            {isSignUpOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSignUpOpen(false)}></div>
                    <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-6 md:p-8 w-full max-w-4xl shadow-2xl shadow-red-500/20 max-h-[85vh] overflow-y-auto">
                        <button
                            onClick={() => setIsSignUpOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="text-center mb-6">
                            <h2 className="text-3xl md:text-4xl font-black mb-2">
                                <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                                    Create Account
                                </span>
                            </h2>
                            <p className="text-gray-400 text-sm">Join Netflix and start watching amazing content!</p>
                        </div>

                        <form onSubmit={handleSignUpSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={signUpData.name}
                                        onChange={handleSignUpChange}
                                        required
                                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={signUpData.email}
                                        onChange={handleSignUpChange}
                                        required
                                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={signUpData.password}
                                        onChange={handleSignUpChange}
                                        required
                                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                        placeholder="Create a password (min. 6 characters)"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters long</p>
                                </div>

                                <div>
                                    <label className="block text-gray-400 text-sm font-medium mb-2">Confirm Password</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={signUpData.confirmPassword}
                                        onChange={handleSignUpChange}
                                        required
                                        className="w-full px-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600/50 focus:ring-2 focus:ring-red-600/20 transition-all duration-300"
                                        placeholder="Confirm your password"
                                    />
                                </div>
                            </div>

                            <div className="flex items-start gap-2 text-sm text-gray-400">
                                <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-gray-800 bg-gray-900 text-red-600 focus:ring-red-600/20" />
                                <span className="text-xs">
                                    I agree to the{' '}
                                    <a href="#" className="text-red-500 hover:text-red-400 transition-colors">Terms of Service</a>
                                    {' '}and{' '}
                                    <a href="#" className="text-red-500 hover:text-red-400 transition-colors">Privacy Policy</a>
                                </span>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 bg-gradient-to-r from-red-600 to-red-800 rounded-xl font-semibold text-white hover:from-red-700 hover:to-red-900 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50"
                            >
                                Create Account
                            </button>
                        </form>

                        <div className="mt-4 text-center pt-3 border-t border-gray-800">
                            <p className="text-gray-400 text-sm">
                                Already have an account?{' '}
                                <button
                                    onClick={switchToSignIn}
                                    className="text-red-500 hover:text-red-400 font-semibold transition-colors"
                                >
                                    Sign In
                                </button>
                            </p>
                        </div>

                        <div className="mt-4 text-center">
                            <p className="text-xs text-gray-500">
                                By signing up, you agree to receive marketing emails from Netflix.
                                You can unsubscribe at any time.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};