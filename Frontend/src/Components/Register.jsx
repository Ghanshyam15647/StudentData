import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/"); // Login page
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-teal-500 to-cyan-600">
      <form
        onSubmit={handleSubmit}
        className="w-[360px] bg-[#1e2a44] rounded-2xl shadow-2xl p-8 relative"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cyan-400 text-white px-8 py-2 rounded-lg text-sm font-semibold">
          SIGN UP
        </div>

        {/* Avatar */}
        <div className="flex justify-center mt-8 mb-6">
          <div className="w-20 h-20 rounded-full bg-slate-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-10 h-10 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0"
              />
            </svg>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div className="bg-slate-700 rounded-lg px-3">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-400"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div className="bg-slate-700 rounded-lg px-3">
            <input
              type="date"
              className="w-full bg-transparent py-3 text-white outline-none"
              onChange={(e) =>
                setForm({ ...form, dob: e.target.value })
              }
              required
            />
          </div>

          <div className="bg-slate-700 rounded-lg px-3">
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-400"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          </div>

          <div className="bg-slate-700 rounded-lg px-3">
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-400"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />
          </div>
        </div>

        {/* Buttons */}
        <button
          type="submit"
          className="w-full mt-6 bg-cyan-400 hover:bg-cyan-500 transition text-white py-3 rounded-lg font-semibold"
        >
          REGISTER
        </button>

        <p className="text-center text-sm text-cyan-300 mt-4">
          Already have an account?{" "}
          <span
            className="cursor-pointer underline"
            onClick={() => navigate("/")}
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
}

export default Register;
