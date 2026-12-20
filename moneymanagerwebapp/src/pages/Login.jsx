import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { assets } from "../assets/assets.js";
import Input from "../components/Input.jsx";
import { validateEmail } from "../util/validation.js";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import { AppContext } from "../context/AppContext.jsx";
import { LoaderCircle } from "lucide-react";
import Header from "../components/Header.jsx";
import toast from "react-hot-toast";
import {
  SESSION_EXPIRED_KEY,
  clearSession,
  getToken,
  isTokenValid,
} from "../util/auth.js";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useContext(AppContext);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // The email activation link sends the user here with ?activated=true or ?activated=false
  useEffect(() => {
    const activated = searchParams.get("activated");
    if (activated === null) return;

    if (activated === "true") {
      toast.success("Your account is activated. You can log in now.", {
        id: "activation",
      });
    } else {
      toast.error("This activation link is invalid or has expired.", {
        id: "activation",
      });
    }
    setSearchParams({}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show a message when the user was sent here because their session expired
  useEffect(() => {
    const hadExpiredToken = getToken() && !isTokenValid();
    if (hadExpiredToken) {
      clearSession();
    }
    if (sessionStorage.getItem(SESSION_EXPIRED_KEY) || hadExpiredToken) {
      sessionStorage.removeItem(SESSION_EXPIRED_KEY);
      toast.error("Your session has expired. Please log in again.", {
        id: "session-expired",
      });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    //basic validation
    if (!validateEmail(email)) {
      setError("Please enter valid email address");
      setIsLoading(false);
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password");
      setIsLoading(false);
      return;
    }

    setError("");

    //LOGIN API call
    try {
      const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        setUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        console.error("Something went wrong", error);
        setError(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col">
      <Header />
      <div className="flex-grow w-full relative flex items-center justify-center overflow-hidden">
        {/* Background image with blur*/}
        <img
          src={assets.login_bg}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover filter blur-sm"
        />

        <div className="relative z-10 w-full max-w-md px-6">
          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8">
            <h3 className="text-2xl font-semibold text-black text-center mb-2">
              Welcome Back
            </h3>
            <p className="text-sm text-slate-700 text-center mb-8">
              Please enter your details to login in
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                label="Email Address"
                placeholder="name@example.com"
                type="text"
              />

              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                label="Password"
                placeholder="*********"
                type="password"
              />

              {error && (
                <p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </p>
              )}

              <button
                disabled={isLoading}
                className={`btn-primary w-full py-3 text-lg font-medium flex items-center justify-center gap-2 ${isLoading ? "opacity-60 cursor-not-allowed" : ""}`}
                type="submit"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle className="animate-spin w-5 h-5" />
                    Logging in...
                  </>
                ) : (
                  "LOGIN"
                )}
              </button>

              <p className="text-sm text-slate-800 text-center mt-6">
                Don&apos;t have an account?
                <Link
                  to="/signup"
                  className="font-medium text-primary underline hover:text-primary-dark transition-colors"
                >
                  Signup
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
