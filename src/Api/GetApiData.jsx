// export const getMoviesData = async () => {
//     try {
//         const response = await fetch(
//             "https://www.omdbapi.com/?apikey=9e408978&s=titanic&page=1"
//         );

//         const data = await response.json();

//         return data;
//     } catch (error) {
//         console.log(error);
//     }
// };
// // apikey=9e408978

export const getMoviesData = async () => {
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&s=fast&page=1`
        );

        const data = await response.json();

        return data;
    } catch (error) {
        console.log(error);
    }
};

export const getMovieDetails = async ({ params }) => {
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&i=${params.movieID}`
        );

        const data = await response.json();

        return data;
    } catch (error) {
        console.log(error);
    }
};