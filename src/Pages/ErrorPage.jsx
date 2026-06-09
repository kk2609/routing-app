// import { Link, useNavigate, useRouteError } from "react-router-dom";

// export const ErrorPage = () => {
//     const error = useRouteError();
//     const navigate = useNavigate();
//     const handleGoBack = () => {
//         navigate(-1);
//     }

//     return (
//         <section className="min-h-screen bg-black text-white flex items-center justify-center px-4">
//             <div className="text-center max-w-2xl">

//                 <h1 className="text-7xl md:text-9xl font-bold text-red-600">
//                     404
//                 </h1>

//                 <h2 className="mt-4 text-2xl md:text-4xl font-semibold">
//                     Lost your way?
//                 </h2>

//                 <p className="mt-4 text-gray-400 text-base md:text-lg">
//                     Sorry, we can't find the page you're looking for.
//                     You'll find lots to explore on the home page.
//                 </p>

//                 {error?.status && (
//                     <p className="mt-3 text-red-500 font-medium">
//                         Error {error.status}
//                     </p>
//                 )}
//                 <div className="mt-8 text-sm text-gray-500 text-text-lg">
//                     {error?.statusText && (
//                         <p>{error.statusText}</p>
//                     )}
//                 </div>

//                 <div className="mt-8">
//                     <Link
//                         to="/"
//                         className="
//                             inline-block
//                             bg-red-600
//                             hover:bg-red-700
//                             px-6
//                             py-3
//                             rounded-md
//                             font-semibold
//                             transition
//                             duration-300
//                             mx-4
//                             align-center
//                             flex justify-center
//                         "
//                     >
//                         Go To Home
//                     </Link>
//                     <button className="
//                             inline-block
//                             bg-red-600
//                             hover:bg-red-700
//                             px-6
//                             py-3
//                             rounded-md
//                             font-semibold
//                             transition
//                             duration-300
//                             flex justify-center
//                         "
//                         onClick={handleGoBack}>
//                         Go Back
//                     </button>
//                 </div>



//             </div>
//         </section>
//     );
// };



import { Link, useNavigate, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
            <div className="text-center max-w-4xl">

                {/* 404 */}
                <h1 className="text-[8rem] md:text-[12rem] font-extrabold text-red-600 leading-none">
                    404
                </h1>

                {/* Title */}
                <h2 className="text-4xl md:text-6xl font-bold mt-2">
                    Page Not Found
                </h2>

                {/* Description */}
                <p className="mt-6 text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto">
                    Sorry, we can't find the page you're looking for.
                    It may have been moved, deleted, or never existed.
                </p>

                {/* Error Status */}
                {error?.status && (
                    <p className="mt-6 text-red-500 font-semibold text-lg">
                        Error Code: {error.status}
                    </p>
                )}

                {/* Error Text */}
                {error?.statusText && (
                    <p className="mt-2 text-gray-500">
                        {error.statusText}
                    </p>
                )}

                {/* Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">

                    <Link
                        to="/"
                        className="
                            bg-white
                            text-black
                            px-8
                            py-3
                            rounded-md
                            font-semibold
                            hover:bg-gray-200
                            transition-all
                            duration-300
                        "
                    >
                        Go To Home
                    </Link>

                    <button
                        onClick={handleGoBack}
                        className="
                            bg-zinc-800
                            border
                            border-zinc-700
                            px-8
                            py-3
                            rounded-md
                            font-semibold
                            hover:bg-zinc-700
                            transition-all
                            duration-300
                            cursor-pointer
                        "
                    >
                        Go Back
                    </button>

                </div>
            </div>
        </section>
    );
};