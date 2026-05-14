import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../utils/moviesSlice";
import { API_Options } from "../utils/constants";
import { useSelector } from "react-redux";

const useNowPlayinMovies = () => {
  const dispatch = useDispatch();
  const movies = useSelector((store) => store.movie.nowPlayingMovies);
  const getNowPlayingMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      API_Options,
    );
    const data = await response.json();
    //const json = JSON.stringify(data);
    dispatch(addNowPlayingMovies(data.results));
  };
  useEffect(() => {
    if (!movies || movies.length === 0) {
      getNowPlayingMovies();
    }
  }, [dispatch, movies]);
};

export default useNowPlayinMovies;
