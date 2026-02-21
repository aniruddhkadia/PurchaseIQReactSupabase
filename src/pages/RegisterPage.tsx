import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { Eye, EyeOff } from "lucide-react";
import "../styles/Auth.css";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // 1. Fetch location automatically (IP-based for demo)
      let location = "Unknown";
      try {
        const locRes = await fetch("http://ip-api.com/json");
        const locData = await locRes.json();
        if (locData.status === "success") {
          location = `${locData.city}, ${locData.country}`;
        }
      } catch (locErr) {
        console.warn("Failed to fetch location automatically:", locErr);
      }

      // 2. Sign up the user (Supabase Auth)
      const { data: signUpData, error: signUpError } =
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username,
              phone,
              location: location, // Pass location here so trigger can use it
            },
          },
        });

      if (signUpError) {
        // Handle specific rate limit error slightly better for UX
        if (signUpError.status === 429) {
          throw new Error("Too many sign up attempts. Please try again later.");
        }
        throw signUpError;
      }

      const userId = signUpData.user?.id;
      if (!userId) {
        throw new Error("Registration failed, no user ID returned.");
      }

      // No manual insert here - public.handle_new_user() trigger handles profile creation

      // Registration successful
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Error occurred during registration");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          {/* Logo matching the reference image */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 0C25.5 0 30 4.5 30 10V18H20C14.5 18 10 13.5 10 8V0H20Z"
              fill="currentColor"
            />
            <path
              d="M40 20C40 25.5 35.5 30 30 30H22V20C22 14.5 26.5 10 32 10H40V20Z"
              fill="currentColor"
            />
            <path
              d="M20 40C14.5 40 10 35.5 10 30V22H20C25.5 22 30 26.5 30 32V40H20Z"
              fill="currentColor"
            />
            <path
              d="M0 20C0 14.5 4.5 10 10 10H18V20C18 25.5 13.5 30 8 30H0V20Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="auth-header">
          <h2>Create Account</h2>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
              required
              disabled={isLoading}
              placeholder="enter username..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
              disabled={isLoading}
              placeholder="enter email..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone (optional)</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-input"
              disabled={isLoading}
              placeholder="enter phone number..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="form-input-container">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
                disabled={isLoading}
                placeholder="enter password..."
                style={{ paddingRight: "40px" }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?
          <Link to="/login" className="auth-link">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
