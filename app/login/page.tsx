'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/shared/Logo';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // First, try to log in
      let response = await fetch('/api/auth/mock-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      // If user doesn't exist, create a new account
      if (response.status === 404) {
        response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      // Check if user has a profile
      if (data.user.hasProfile) {
        // Redirect to discover page
        router.push('/discover');
      } else {
        // Redirect to profile creation (for now, just go to discover)
        // TODO: Create an onboarding/profile creation page
        router.push('/discover');
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // Quick login buttons for test users
  const testUsers = [
    { email: 'emma.seeking@example.com', name: 'Emma (Seeking)' },
    { email: 'james.providing@example.com', name: 'James (Providing)' },
    { email: 'alex.seeking@example.com', name: 'Alex (Seeking)' },
    { email: 'sophia.providing@example.com', name: 'Sophia (Providing)' },
    { email: 'marcus.seeking@example.com', name: 'Marcus (Seeking)' },
  ];

  const quickLogin = async (userEmail: string) => {
    setEmail(userEmail);
    setLoading(true);
    setError('');

    try {
      // First, try to log in
      let response = await fetch('/api/auth/mock-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail }),
      });

      // If user doesn't exist, create a new account
      if (response.status === 404) {
        response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: userEmail }),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      router.push('/discover');
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md animate-scale-in">
        <div className="bg-white rounded-3xl elevation-4 p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <Logo size="lg" />
            </div>
            <p className="text-sm text-gray-500">Development Mode</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 focus:bg-white outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-xs elevation-1">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3.5 rounded-full font-semibold elevation-2 hover:elevation-3 disabled:opacity-50 transition-all duration-200 active:scale-95 ripple"
            >
              {loading ? 'Logging in...' : 'Continue'}
            </button>
          </form>

          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-gray-200"></div>
              <p className="text-xs text-gray-500 font-medium">Test Accounts</p>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <div className="space-y-2">
              {testUsers.map((user) => (
                <button
                  key={user.email}
                  onClick={() => quickLogin(user.email)}
                  disabled={loading}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl transition-colors disabled:opacity-50 text-sm font-medium text-gray-700 active:scale-95"
                >
                  {user.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
