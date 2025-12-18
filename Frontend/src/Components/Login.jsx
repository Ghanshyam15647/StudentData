import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('loginTimeStamp', Date.now());

      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-teal-500 to-cyan-600">
      <form
        onSubmit={handleSubmit}
        className="w-[360px] bg-[#1e2a44] rounded-2xl shadow-2xl p-8 relative"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cyan-400 text-white px-8 py-2 rounded-lg text-sm font-semibold">
          SIGN IN
        </div>
        {/* <button
  type="button"
  onClick={() => navigate("/register")}
  className="w-full mt-6 bg-cyan-400 hover:bg-cyan-500 transition text-white py-3 rounded-lg font-semibold"
>
  SIGN IN
</button> */}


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

        {error && (
          <p className="text-red-400 text-sm text-center mb-3">{error}</p>
        )}

        <div className="space-y-2">
          <div className="flex items-center bg-slate-700 rounded-lg px-2">
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-400"
              required
            />
          </div>

          <div className="flex items-center bg-slate-700 rounded-lg px-2">
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-400"
              required
            />
          </div>
        </div>

        <div className="flex justify-between text-xs text-cyan-300 mt-4">
          <label className="flex items-center gap-1">
            <input type="checkbox" /> Remember me
          </label>
          <span className="cursor-pointer">Forgot your password?</span>
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-cyan-400 hover:bg-cyan-500 transition text-white py-3 rounded-lg font-semibold"
        >
          LOGIN
        </button>
        <p className="text-center text-sm text-cyan-300 mt-4">
  Don’t have an account?{" "}
  <span
    className="cursor-pointer underline"
    onClick={() => navigate("/register")}
  >
    Sign Up
  </span>
</p>
      </form>
    </div>
  );
}
export default Login;
