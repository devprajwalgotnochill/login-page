import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../api/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  //
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const { token } = await loginUser({ email, password });
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <>
      <div className="flex justify-center items-center h-screen ">
        <div className="border border-white p-4 m-2 flex flex-col gap-4 max-w-xl w-3xl">
          <form
            className="flex flex-col gap-2 text-white"
            onSubmit={handleSubmit}
          >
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
            {/* */}
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border-solid border active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            />

            {error && <div className="border p-2 text-center">{error}</div>}

            <button
              type="submit"
              className="bg-white text-black box-border border cursor-pointer active:shadow-[0_0_10px_rgba(255,255,255,0.9)] p-2"
            >
              login
            </button>
            {/* */}
          </form>

          <div className="text-center text-white">
            no account?{" "}
            <Link to="/register" className="underline text-blue-700">
              <span className="">register</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
