import { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import { notifySuccess, notifyError } from "../components/Toast";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  // Handle Google login token
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const error = params.get("error");

    if (error === "not_registered") {
      notifyError("You need to register first before logging in with Google!");
    }

    if (token) {
      localStorage.setItem("token", token);
      axios
        .get("http://localhost:5000/api/auth/google/user", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          login(res.data.user);
          notifySuccess("Google login successful!");
          navigate("/");
        })
        .catch(() => notifyError("Failed to fetch user info"));
    }
  }, [location.search, login, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      const { token, user, message } = res.data;

      if (token && user) {
        localStorage.setItem("token", token);
        login(user);
        notifySuccess("Login successful!");
        navigate("/");
      } else {
        notifyError(message || "Login failed!");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid email or password!";
      notifyError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      
      {/* Decorative background image with rounded boundaries */}
      <div className="absolute left-0 top-0 bottom-0 w-1/4 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-900 rounded-r-[100px]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        >
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-800/70 to-indigo-900/90 rounded-r-[100px]"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 min-h-[calc(100vh-80px)] flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
          <div className="flex-1 max-w-xl relative">
            {/* Main heading card */}
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-purple-100 shadow-lg mb-8">
              <h1 className="text-5xl font-bold text-purple-900 mb-6 leading-tight">
                Welcome to your professional community
              </h1>
              <p className="text-xl text-gray-600">
                Connect with opportunities, grow your career, and build your professional network.
              </p>
            </div>
            
            {/* Inspirational quotes section */}
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-purple-100 shadow-sm">
                <p className="text-lg italic text-purple-900 mb-2">
                  "Success is not the key to happiness. Happiness is the key to success."
                </p>
                <p className="text-sm text-purple-600 font-medium">— Albert Schweitzer</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-purple-100 shadow-sm">
                <p className="text-lg italic text-purple-900 mb-2">
                  "The only way to do great work is to love what you do."
                </p>
                <p className="text-sm text-purple-600 font-medium">— Steve Jobs</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-purple-100 shadow-sm">
                <p className="text-lg italic text-purple-900 mb-2">
                  "Opportunities don't happen. You create them."
                </p>
                <p className="text-sm text-purple-600 font-medium">— Chris Grosser</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-300 shadow-sm p-6">
              <h2 className="text-3xl font-light text-gray-900 mb-6">Sign in</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-gray-400 rounded focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border border-gray-400 rounded focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="show-password"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                  />
                  <label htmlFor="show-password" className="ml-2 text-sm text-gray-700">
                    Show password
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-purple-600 text-white py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50"
                >
                  {isLoading ? "Signing in..." : "Sign in"}
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center py-3 px-4 border border-gray-400 rounded-full hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Continue with Google</span>
              </button>
            </div>

            <p className="text-center text-sm text-gray-600 mt-6">
              New to JobPortal?{" "}
              <Link to="/register" className="text-purple-600 font-semibold hover:underline">
                Join now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}