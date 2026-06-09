// export const Card = ({ curmovie }) => {
//     const { Poster, Title, Year, Type } = curmovie;

//     return (
//         <li className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300">
//             <img
//                 src={Poster}
//                 alt={Title}
//                 className="w-full h-80 object-cover"
//             />

//             <div className="p-4">
//                 <h2 className="text-xl font-bold text-white truncate">
//                     {Title}
//                 </h2>

//                 <div className="flex justify-between items-center mt-3">
//                     <span className="bg-red-600 px-3 py-1 rounded-full text-sm text-white">
//                         {Type}
//                     </span>

//                     <span className="text-gray-400">
//                         {Year}
//                     </span>
//                 </div>
//             </div>
//         </li>
//     );
// };





import { Link } from "react-router-dom";

export const Card = ({ curmovie }) => {
    const { Poster, Title, Year, Type, imdbID } = curmovie;

    return (
        <li className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden transition-all duration-500 hover:border-red-600/50 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/20">

            <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>

            <div className="relative overflow-hidden">
                <img
                    src={Poster}
                    alt={Title}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-3 right-3 bg-red-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg z-20">
                    {Type}
                </div>
            </div>

            <div className="p-5 relative z-20 bg-gradient-to-br from-gray-900 to-black">
                <h2 className="text-lg font-bold text-white truncate mb-3 group-hover:text-red-500 transition-colors duration-300">
                    {Title}
                </h2>

                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-yellow-400 text-sm font-semibold">8.5</span>
                    </div>
                    <span className="text-gray-400 text-sm font-medium">
                        {Year}
                    </span>
                </div>

                <Link
                    to={`/movie/${imdbID}`}
                    className="group/link relative w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50 overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        More Info
                        <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </Link>
            </div>
        </li>
    );
};