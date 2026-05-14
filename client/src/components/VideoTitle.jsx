import { IoMdPlay } from "react-icons/io";
import { BsExclamationCircle } from "react-icons/bs";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="pt-[30%] sm:pt-[15%] px-[5%] w-screen aspect-video absolute top-[13%] sm:top-0 left-0 z-10 inset-0 bg-gradient-to-r from-black">
      <p className="lg:text-6xl md:text-3xl font-bold m-4 text-white">
        {title}
      </p>
      <p className="hidden md:block md:text-xl mx-4 w-1/3 pb-10 text-white">
        {overview}
      </p>
      <div className="flex gap-2 lg:text-lg w-1/4">
        <button
          className="bg-white text-black flex items-center gap-1 rounded-md px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm md:px-5 md:py-2 md:text-base hover:bg-opacity-80">
          <IoMdPlay />
          Play
        </button>

        <button
          className="bg-gray-500 bg-opacity-50 text-white flex items-center gap-1 rounded-md px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm md:px-5 md:py-2 md:text-base hover:bg-gray-500"
        >
          <BsExclamationCircle />
          More Info
        </button>
        
      </div>
    </div>
  );
};

export default VideoTitle;
