
import { useState } from "react";
import { Link } from "react-router-dom";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (isLogin) {
      console.log("Login data:", {
        email: formData.email,
        password: formData.password,
      });
    } else {
      console.log("Signup data:", formData);
    }

    // Connect your backend API here.
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setShowPassword(false);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#0b1220] flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-[#101827] rounded-2xl overflow-hidden shadow-2xl border border-gray-800">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white">

          <Link to="/home-page" className="text-3xl font-extrabold tracking-wide">
            Connectly<span className="text-indigo-300">.</span>
          </Link>

          <div>
            <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-3xl mb-7">
              💬
            </div>

            <h1 className="text-4xl font-bold leading-tight mb-5">
              Connect with people who matter.
            </h1>

            <p className="text-indigo-100 leading-relaxed text-base">
              Build meaningful connections, share your thoughts, and stay
              connected with the people around you.
            </p>
          </div>

          <p className="text-sm text-indigo-200">
            © 2026 Connectly. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-10 md:p-12">

          {/* Mobile Logo */}
          <Link
            to="/home-page"
            className="md:hidden text-2xl font-extrabold text-white block mb-10"
          >
            Connectly<span className="text-indigo-400">.</span>
          </Link>

          <div className="mb-8">
            <p className="text-indigo-400 font-semibold text-sm mb-3">
              WELCOME TO CONNECTLY
            </p>

            <h2 className="text-3xl font-bold text-white mb-3">
              {isLogin ? "Welcome back!" : "Create an account"}
            </h2>

            <p className="text-gray-400 text-sm">
              {isLogin
                ? "Enter your details to access your account."
                : "Join Connectly and start building connections."}
            </p>
          </div>

          {/* Login / Signup Toggle */}
          <div className="flex bg-[#1b2638] p-1 rounded-xl mb-7">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`w-1/2 py-3 rounded-lg text-sm font-semibold transition ${
                isLogin
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`w-1/2 py-3 rounded-lg text-sm font-semibold transition ${
                !isLogin
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {!isLogin && (
              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full bg-[#1b2638] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition placeholder:text-gray-500"
                />
              </div>
            )}

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="w-full bg-[#1b2638] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition placeholder:text-gray-500"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  minLength={8}
                  className="w-full bg-[#1b2638] border border-gray-700 rounded-xl px-4 py-3 pr-20 text-white outline-none focus:border-indigo-500 transition placeholder:text-gray-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 text-sm"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                  className="w-full bg-[#1b2638] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition placeholder:text-gray-500"
                />
              </div>
            )}

            {isLogin && (
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-indigo-400 text-sm hover:text-indigo-300 transition"
                >
                  Forgot Password?
                </Link>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-indigo-600/20"
            >
              {isLogin ? "Login to Connectly" : "Create Account"}
            </button>

          </form>

          {/* Bottom Text */}
          <p className="text-center text-gray-400 text-sm mt-7">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={switchMode}
              className="text-indigo-400 font-semibold ml-2 hover:text-indigo-300"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Auth;
