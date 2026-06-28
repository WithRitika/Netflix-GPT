import { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div className="relative h-screen overflow-hidden">
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/a565a928-abda-47bd-860a-55be00b7fefc/web/IN-en-20260615-TRIFECTA-perspective_7ffb95f0-7b86-4dfa-9920-7f5651418d65_large.jpg"
        alt="background"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black via-black/20 to-black "></div>
      <Header />

      <div className="absolute inset-0 flex justify-center items-center">
        <form className="bg-black/80 text-white px-16 py-12 rounded-md w-full max-w-md">
          <h1 className="text-3xl font-semibold mb-8">
            {" "}
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>
           {!isSignInForm && <input
            type="text"
            placeholder="Full Name"
            className="bg-zinc-700 w-full mb-4 px-4 py-4 rounded text-white placeholder-gray-400 outline-none focus:bg-zinc-600"
          />}
          <input
            type="text"
            placeholder="Email Address"
            className="bg-zinc-700 w-full mb-4 px-4 py-4 rounded text-white placeholder-gray-400 outline-none focus:bg-zinc-600"
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-zinc-700 w-full mb-4 px-4 py-4 rounded text-white placeholder-gray-400 outline-none focus:bg-zinc-600"
          />
          {!isSignInForm && <input
            type="password"
            placeholder="Re-enter Password"
            className="bg-zinc-700 w-full mb-4 px-4 py-4 rounded text-white placeholder-gray-400 outline-none focus:bg-zinc-600"
          />}
          <button
            type="submit"
            className="bg-red-600 py-4 w-full rounded font-semibold text-white cursor-pointer hover:bg-red-700"
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>
          <p className="text-sm text-gray-400 mt-2">
            {isSignInForm ? "New to Netflix? " : "Already a member? "}
            <span
              onClick={toggleSignInForm}
              className="text-white font-semibold cursor-pointer hover:underline"
            >
              {isSignInForm ? "Sign up now." : "Sign in now."}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
