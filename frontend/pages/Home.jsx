import React from "react";
import { Link } from "react-router";

function Home() {
  return (
    <div className="text-white flex justify-center items-center h-screen flex-col ">
      <div className="">This is home</div>

      <div className="flex gap-5">
        <Link to="/login" className="text-blue-700">
          Login
        </Link>

        <Link to="/register" className="text-blue-700">
          Register
        </Link>
      </div>
    </div>
  );
}

export default Home;
