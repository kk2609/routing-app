import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Movie } from "./Pages/Movie";
import { Contact } from "./Pages/Contact";

import AppLayout from "./Components/Layout/AppLayout";
import { ErrorPage } from "./Pages/ErrorPage";

import { MovieDetails } from "./Components/UI/MovieDetails";

import { getMoviesData, getMovieDetails } from "./Api/GetApiData";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/movie",
        element: <Movie />,
        loader: getMoviesData,
      },
      {
        path: "/movie/:movieID",
        element: <MovieDetails />,
        // loader: getMovieDetails,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;