import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { netflixLogo, userIcon } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import GPTSearch from "./GPTSearch";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const showGPT = useSelector((store) => store.gpt.showGptSearch);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("http://localhost:3000/auth/check", {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        if (data.user) {
          const response = await fetch("http://localhost:3000/api/user", {
            method: "POST",
            credentials: "include",
            body: JSON.stringify({ email: data.user.email }),
            headers: {
              "Content-Type": "application/json",
            },
          });
          const userData = await response.json();
          dispatch(addUser(userData));
          navigate("/browse");
        } else {
          navigate("/");
        }
      } catch (error) {
        console.log("Error checking authentication:", error);
      }
    };

    checkAuth();
  }, []);

  //Unsubscribe when component unmounts

  const handleSignOut = async () => {
    dispatch(removeUser());
    await fetch("http://localhost:3000/logout", {
      method: "POST",
      credentials: "include",
    });
    navigate("/");
    // res.clearCookie("token");
    // signOut(auth)
    //   .then(() => {
    //     // Sign-out successful.
    //     signOut(auth);
    //   })
    //   .catch((error) => {
    //     <h1>{error.message}</h1>;
    //     // An error happened.
    //   });
  };
  return (
    <div>
      <div
        className="flex
flex-col sm:flex-row
items-center
sm:justify-between
absolute
w-full
px-4 sm:px-8
py-2
gap-4 sm:gap-0
bg-gradient-to-b from-black
z-30"
      >
         <div className="flex flex-row items-center text-white gap-8">
          <img className="hidden sm:block w-44" src={netflixLogo} alt="Netflix_logo" />
          {/* <div>Home</div>
          <div>TV Shows</div>
          <div>Movies</div> */}
        </div>
        {user && (
          <div className="w-full flex justify-end sm:flex-row sm:items-center gap-4 md:">
            <button
              className="bg-purple-700 text-white p-2 rounded-md min-w-[120px]"
              onClick={() => dispatch(toggleGptSearchView())}
            >
              {showGPT ? "Home" : "GPT Search"}{" "}
            </button>
            <div className="hidden sm:flex flex-col p-2 m-2">
              <img
                className="mx-auto w-12 rounded-md"
                src={userIcon}
                alt="user-icon"
              />
              <span className="text-white font-bold text-sm text-center">
                {user.full_name}
              </span>
            </div>

            <button
              className="bg-red-600 rounded-md text-white font-bold p-2 bg-gradient-to-b from-red-600 to-red-800 h-10 self-center"
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
