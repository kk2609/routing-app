import { useState } from "react";

export const Contact = () => {
    const [formdata, setFormData] = useState({
        fname: "",
        lname: "",
        email: "",
        num: "",
        msg: "",
    });

    const ValueChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(formdata);

        setFormData({
            fname: "",
            lname: "",
            email: "",
            num: "",
            msg: "",
        });
    };

    return (
        <section className="min-h-screen bg-black flex items-center justify-center px-6 py-12">
            <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">

                {/* Left Section */}
                <div>
                    <p className="text-red-600 uppercase tracking-widest font-semibold mb-4">
                        Netflix Support
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        We'd Love To
                        <span className="text-red-600 block">
                            Hear From You
                        </span>
                    </h1>

                    <p className="text-gray-400 text-lg mt-6 leading-relaxed">
                        Have questions about movies, subscriptions, accounts,
                        or recommendations? Reach out to us and our team
                        will get back to you as soon as possible.
                    </p>

                    <div className="mt-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 rounded-full bg-red-600"></div>
                            <p className="text-gray-300">
                                24/7 Customer Support
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 rounded-full bg-red-600"></div>
                            <p className="text-gray-300">
                                Quick Response Time
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 rounded-full bg-red-600"></div>
                            <p className="text-gray-300">
                                Trusted By Millions Of Users
                            </p>
                        </div>

                    </div>
                </div>

                {/* Right Section - Contact Form */}
                <div className="bg-[#141414] border border-gray-800 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(229,9,20,0.15)]">

                    <h2 className="text-3xl font-bold text-white mb-2">
                        Send Message
                    </h2>

                    <p className="text-gray-400 mb-8">
                        Fill out the form and we'll contact you soon.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        {/* Name Fields */}
                        <div className="grid md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                name="fname"
                                placeholder="First Name"
                                value={formdata.fname}
                                onChange={ValueChange}
                                required
                                className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl p-4 outline-none focus:border-red-600 transition"
                            />

                            <input
                                type="text"
                                name="lname"
                                placeholder="Last Name"
                                value={formdata.lname}
                                onChange={ValueChange}
                                required
                                className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl p-4 outline-none focus:border-red-600 transition"
                            />

                        </div>

                        {/* Email */}
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formdata.email}
                            onChange={ValueChange}
                            required
                            className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl p-4 outline-none focus:border-red-600 transition"
                        />

                        {/* Mobile */}
                        <input
                            type="tel"
                            name="num"
                            placeholder="Mobile Number"
                            value={formdata.num}
                            onChange={ValueChange}
                            className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl p-4 outline-none focus:border-red-600 transition"
                        />

                        {/* Message */}
                        <textarea
                            name="msg"
                            rows="5"
                            placeholder="Tell us how we can help..."
                            value={formdata.msg}
                            onChange={ValueChange}
                            required
                            className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl p-4 outline-none focus:border-red-600 transition resize-none"
                        />

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
                        >
                            Send Message 🚀
                        </button>
                    </form>

                </div>

            </div>
        </section>
    );
};