import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUpcomingMovies } from "../utils/moviesSlice";
import { API_Options } from "../utils/constants";
import { useSelector } from "react-redux";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const upcomingMovies = useSelector((store) => store.movie.upcomingMovies);
  const getUpcomingMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
      API_Options,
    );
    const data = await response.json();
    // const json = JSON.stringify(data);
    dispatch(addUpcomingMovies(data.results));
  };
  useEffect(() => {
   if (!upcomingMovies || upcomingMovies.length === 0) {
      getUpcomingMovies();
    }
  }, [dispatch, upcomingMovies]);
};

export default useUpcomingMovies;
