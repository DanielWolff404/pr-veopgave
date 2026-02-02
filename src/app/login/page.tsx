"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/utils/client";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.user) {
        setMessage("Login successful! Redirecting...");
        setTimeout(() => {
          router.push("/admin");
        }, 1000);
      }
    } catch (err) {
      setError("An unexpected error occurred");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.user) {
        setMessage("Account created successfully! Please check your email for verification.");
      }
    } catch (err) {
      setError("An unexpected error occurred during sign up");
      console.error("Sign up error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/alien_bg_red.jpg)' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-black/50 backdrop-blur-md border-2 border-red-500/30 rounded-xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-red-600 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg border-2 border-red-400/30">
              <LogIn className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-wide">
              ALIEN ACCESS
            </h1>
            <p className="text-red-300 text-lg">Enter the classified zone</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-red-400" />
              </div>
              <input
                type="email"
                placeholder="CLASSIFIED EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-black/70 border-2 border-red-600/40 rounded-lg text-white placeholder-red-300/70 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 font-mono tracking-wider"
                required
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-red-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="ACCESS CODE"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-14 py-4 bg-black/70 border-2 border-red-600/40 rounded-lg text-white placeholder-red-300/70 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 font-mono tracking-wider"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-red-400 hover:text-red-300 transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="bg-red-900/80 border-2 border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm font-mono tracking-wide">
                <span className="text-red-400">ERROR:</span> {error}
              </div>
            )}
            {message && (
              <div className="bg-green-900/80 border-2 border-green-500 text-green-200 px-4 py-3 rounded-lg text-sm font-mono tracking-wide">
                <span className="text-green-400">ACCESS:</span> {message}
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-4">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 px-6 rounded-lg font-bold text-white transition-all duration-300 border-2 font-mono tracking-wider text-lg ${
                  loading
                    ? "bg-gray-800 border-gray-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-600 to-orange-600 border-red-500 hover:from-red-700 hover:to-orange-700 hover:border-red-400 transform hover:scale-105 shadow-lg hover:shadow-red-500/25"
                } focus:outline-none focus:ring-2 focus:ring-red-500`}
              >
                {loading ? "ACCESSING..." : "ENTER SYSTEM"}
              </button>

              <button
                type="button"
                onClick={handleSignUp}
                disabled={loading}
                className={`w-full py-4 px-6 rounded-lg font-bold border-2 text-white transition-all duration-300 font-mono tracking-wider ${
                  loading
                    ? "bg-gray-800/50 border-gray-600 cursor-not-allowed"
                    : "bg-black/50 border-orange-500/70 text-orange-300 hover:bg-orange-900/30 hover:border-orange-400 transform hover:scale-105 shadow-lg hover:shadow-orange-500/25"
                } focus:outline-none focus:ring-2 focus:ring-orange-500`}
              >
                {loading ? "REGISTERING..." : "REQUEST ACCESS"}
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <button
              onClick={() => router.push("/")}
              className="text-red-300 hover:text-red-200 transition-colors text-sm font-mono tracking-wide border border-red-600/30 px-4 py-2 rounded hover:border-red-500/50 hover:bg-red-900/20"
            >
              ← RETURN TO BASE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
