export const Loading = () => {
    return (
        <section className="bg-black min-h-screen px-8 py-10">
            <div className="max-w-7xl mx-auto">

                <div className="h-12 w-80 bg-gray-800 rounded mx-auto mb-10 animate-pulse"></div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="bg-gray-900 rounded-xl overflow-hidden"
                        >
                            <div className="h-80 bg-gray-800 animate-pulse"></div>

                            <div className="p-4">
                                <div className="h-6 bg-gray-800 rounded mb-4 animate-pulse"></div>

                                <div className="flex justify-between">
                                    <div className="h-8 w-20 bg-gray-800 rounded-full animate-pulse"></div>
                                    <div className="h-6 w-12 bg-gray-800 rounded animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};