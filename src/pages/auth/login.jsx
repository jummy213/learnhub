import { Link } from "react-router-dom";
import loginIllustration from "/image.png";

export default function Login() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-10 lg:px-20">
        {/* Back Button */}
        <Link
          to="/"
          className="mb-6 inline-block text-sm text-gray-600 hover:text-teal-500"
        >
          ← Back
        </Link>

        <h2 className="text-3xl font-bold mb-6">Login</h2>

        <form className="space-y-5">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <button className="w-full bg-teal-500 text-white font-semibold py-2 rounded-md hover:bg-teal-600 transition">
            Login
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="text-teal-500 hover:underline">
              Register
            </Link>
          </p>
          <p>
            Forgot Password?{" "}
            <Link to="/recover" className="text-teal-500 hover:underline">
              Recover
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gray-100">
        <img
          src={loginIllustration}
          alt="Login Illustration"
          className="max-w-md"
        />
      </div>
    </div>
  );
}
