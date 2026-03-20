'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Aurora from '@/components/aurora';
import GlassIcons from '@/components/glass-icons';

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/dashboard');
    }
  }, [status, router]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <Aurora
        colors={['#4f46e5', '#7c3aed', '#ec4899']}
        blendMode="screen"
        speed={0.3}
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-12 mt-[-10rem] text-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
              Explain My Plan
            </h1>
            <p className="text-gray-400 text-lg">
              Transform your ideas into clear, actionable plans with AI
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-white mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-400">
                  Sign in with your Google account to continue
                </p>
              </div>

              <button
                onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 c0-3.331,2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C15.503,2.988,13.834,2,12,2C6.477,2,2,6.477,2,12 s4.477,10,10,10c5.523,0,10-4.477,10-10c0-0.693-0.089-1.372-0.255-2.034H12.545z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-gray-900/50 text-gray-500">
                    Or explore without signing in
                  </span>
                </div>
              </div>

              <button
                onClick={() => router.push('/demo')}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 border border-gray-700"
              >
                Try Demo
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="mt-12 grid grid-cols-3 gap-4 text-center">
            <div className="text-gray-400">
              <div className="text-2xl font-bold text-indigo-400 mb-1">
                100%
              </div>
              <p className="text-xs">Free</p>
            </div>
            <div className="text-gray-400">
              <div className="text-2xl font-bold text-purple-400 mb-1">
                AI-Powered
              </div>
              <p className="text-xs">Gemini</p>
            </div>
            <div className="text-gray-400">
              <div className="text-2xl font-bold text-pink-400 mb-1">
                Instant
              </div>
              <p className="text-xs">Results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
