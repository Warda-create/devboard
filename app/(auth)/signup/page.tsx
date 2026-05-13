"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await signup({ name, email, password });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gradient-to-br from-blue-50 via-white to-indigo-50">

      {/* IMAGE SIDE */}
      <div className="hidden lg:block relative h-screen w-full overflow-hidden">

        <Image
          src="/images/9.png"
          alt="Team collaboration"
          fill
          className="object-cover object-center scale-105"
          priority
        />

        {/* overlay for premium look */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-indigo-900/20" />

        {/* soft glow effects */}
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-blue-400/20 blur-3xl rounded-full" />
        <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-indigo-400/20 blur-3xl rounded-full" />
      </div>

      {/* FORM SIDE */}
      <div className="flex items-center justify-center p-6 sm:p-10">

        <div className="w-full max-w-md">

          {/* CARD */}
          <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl p-8 sm:p-10">

            {/* HEADER */}
            <div className="text-center mb-8">

              <div className="inline-flex h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 items-center justify-center text-white font-black text-xl shadow-md mb-4">
                D
              </div>

              <h1 className="text-3xl font-bold text-slate-900">
                Create your account
              </h1>

              <p className="text-slate-500 text-sm mt-2">
                Start managing projects with DevBoard
              </p>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <Input
                label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-100 p-3 rounded-xl">
                  {error}
                </div>
              )}

              <Button type="submit" loading={loading} fullWidth size="lg">
                Create account
              </Button>
            </form>

            {/* FOOTER */}
            <p className="text-center text-sm text-slate-500 mt-6">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-600 font-semibold hover:text-blue-700 transition"
              >
                Sign in
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}