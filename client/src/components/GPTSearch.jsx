import { backgroundImage } from "../utils/constants";
import client from "../utils/groq";
import { useRef, useState } from "react";
import { API_Options } from "../utils/constants";
import MovieList from "./MovieList";

const GPTSearch = () => {
  const [movies, setMovies] = useState([]);
  const searchText = useRef(null);
  const handleSearch = async () => {
    //api request to groq client to fetch 5 movies based on search text
    const response = await client.responses.create({
      model: "openai/gpt-oss-20b",
      input: `${searchText.current.value} .movies separated by commas, in csv format with no additional text.Please include movies for which we can fetch data from TMDB. If you dont find any movies, return an empty string. `,
    });
    //creating an array of movies from the response by splitting the csv string
    const movieList =
      response.output_text.split(",").length > 5
        ? response.output_text.split(",").slice(0, 5)
        : response.output_text.split(","); // get only the first 5 movies
    console.log("MovieList", movieList);

    if (movieList.length > 0) {
      const tmdbresults = await Promise.all(
        movieList.map(async (movie) => {
          let res = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${movie.trim()}&include_adult=false&language=en-US&page=1`,
            API_Options,
          );
          let data = await res.json();
          return data.results[0]; // return instead of console.log
        }),
      );

      console.log("Final Results:", tmdbresults);
      setMovies(tmdbresults); // now store actual movie data
    }
  };
  return (
    <div>
      <div className="flex flex-col min-h-screen items-center pt-[20vh]">
        <img
          className="fixed inset-0 w-full h-full object-cover -z-10"
          src={backgroundImage}
          alt="background"
        />
        <form
          className="flex flex-row items-center justify-between bg-black z-10 w-full sm:w-1/2 rounded-md px-[5%] py-2 bg-opacity-70 -translate-y-10"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            ref={searchText}
            className="flex flex-col p-2 m-2 bg-gray-200 text-gray-800 placeholder:text-gray-500 rounded-md font-semibold hover:bg-gray-300 transition items-center gap-3 justify-center h-14 w-full max-w-xl"
            placeholder="Search Movie "
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
          <button
            className="p-2 bg-red-600 hover:bg-red-700  font-bold sm:text-lg rounded-md text-white bg-gradient-to-b from-red-600 to-red-800 sm:w-1/6 "
            onClick={handleSearch}
          >
            Search
          </button>
        </form>
        {movies.length > 0 && (
          <div className="z-10 bg-black/70 rounded-md mt-6 p-4 w-[95%] sm:w-[90%] lg:w-[85%] xl:w-[80%]">
            <MovieList title={"Search Results"} movies={movies} />
          </div>
        )}
      </div>
    </div>
  );
};

export default GPTSearch;
