import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { Eye, EyeOff } from "lucide-react";
import "../styles/Auth.css";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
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
      // 1. Try to sign in assuming identifier is an email
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: identifier,
        password,
      });

      if (signInError) {
        // 2. If it fails, check if identifier is a phone number in user_profiles
        const { data: profile, error: profileError } = await supabase
          .from("user_profiles")
          .select("email")
          .eq("phone", identifier)
          .single();

        if (profileError || !profile) {
          throw new Error("Invalid login credentials");
        }

        // 3. If phone matches an email, try signing in with that email
        const emailFromPhone = profile.email;
        const { error: secondError } = await supabase.auth.signInWithPassword({
          email: emailFromPhone,
          password,
        });

        if (secondError) throw secondError;
      }

      navigate("/");
    } catch (err: any) {
      setError(err.message || "Login failed");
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
          <h2>Welcome back</h2>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="identifier">Email</label>
            <input
              id="identifier"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="form-input"
              required
              disabled={isLoading}
              placeholder="enter email..."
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
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          Dont have an account?
          <Link to="/register" className="auth-link">
            Sign up for Free
          </Link>
        </div>
      </div>
    </div>
  );
}
