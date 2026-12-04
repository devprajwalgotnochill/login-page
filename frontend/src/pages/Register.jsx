import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { registerUser } from "../api/auth";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password != confirm) {
      setError("the password didnt match");
      return;
    }

    try {
      const { token } = await registerUser({
        name,
        email,
        password,
        password_confirmation: confirm,
      });
      localStorage.setItem("token", token);
      navigate("/");
    } catch (err) {
      // display error form the backend
      // laravel sends validation errors as { errors: { field: [messages] } }
      const errors = err.response?.data?.errors;
      const first = errors ? Object.values(errors)[0][0] : null;
      setError(first || err.response?.data?.message || "Register failed");
    }
  }

  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <div className="border border-white p-4 m-2 flex flex-col gap-4 max-w-xl w-3xl">
          <form onSubmit={handleSubmit}  className="flex flex-col gap-2 text-white " >
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}

              required
              className="border-solid border active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border-solid border active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            />

            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border-solid border active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            />

            <label>Confirm Password:</label>
            <input
              type="password"
              name="confirmPassword"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className="border-solid border active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            />

            {error && <div className="border p-2 text-center">{error}</div>}

            <button
              type="submit"
              className="bg-white text-black box-border border cursor-pointer active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            >
              register
            </button>
          </form>
          <div className="text-center text-white">
            already have an account?{" "}
            <Link to="/login" className="underline  text-blue-700">
              login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
