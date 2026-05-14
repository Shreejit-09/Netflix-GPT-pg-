import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const movies = useSelector((store) => store.movie.nowPlayingMovies);
  if (!movies || movies.length === 0) return console.log("No movies available");
  // const mainMovie = movies[Math.floor(Math.random() * movies.length)];
  const mainMovie = movies[0];
  const {title, overview, id} = mainMovie;
  //const mainMovie =
  return (
    <div className="relative h-[70vh] sm:h-screen bg-gradient-to-b from-transparent to-black">
      
      <VideoTitle title={title} overview={overview} />
      <VideoBackground movieId={id} />
    </div>
  );
};

export default MainContainer;
