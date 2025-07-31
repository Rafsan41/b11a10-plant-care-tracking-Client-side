import React from "react";
import { useNavigate } from "react-router";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 text-center px-4">
      <h1 className="text-[120px] sm:text-[160px] font-extrabold text-green-600">
        404!!{" "}
        <DotLottieReact
          className="w-[200]"
          src="https://lottie.host/252a4881-63cb-40aa-81e0-5fd2a2e9a999/UwVnV7gbTl.lottie"
          loop
          autoplay
        />
      </h1>
      <h2 className="text-3xl sm:text-4xl font-semibold text-base-content">
        Lost in the jungle? 🌿
      </h2>
      <p className="mt-2 text-base sm:text-lg text-gray-500">
        The page you're looking for doesn’t exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        className="my-10 btn btn-success px-6"
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
