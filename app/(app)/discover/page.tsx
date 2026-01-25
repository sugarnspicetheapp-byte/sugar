'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProfileCard from '@/components/profile/ProfileCard';
import Logo from '@/components/shared/Logo';
import { Sparkles } from 'lucide-react';

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [matchNotification, setMatchNotification] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const response = await fetch('/api/discover');

      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        throw new Error('Failed to fetch profiles');
      }

      const data = await response.json();
      setProfiles(data.profiles || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (currentIndex >= profiles.length) return;

    const currentProfile = profiles[currentIndex];

    try {
      const response = await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toUserId: currentProfile.userId,
          isLike: true,
        }),
      });

      const data = await response.json();

      if (data.isMatch) {
        setMatchNotification(true);
        setTimeout(() => setMatchNotification(false), 3000);
      }

      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };

  const handlePass = async () => {
    if (currentIndex >= profiles.length) return;

    const currentProfile = profiles[currentIndex];

    try {
      await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toUserId: currentProfile.userId,
          isLike: false,
        }),
      });

      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      console.error('Error passing profile:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white elevation-2 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <Logo size="md" />
              <div className="flex gap-2">
                <div className="w-24 h-10 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="w-20 h-10 bg-gray-200 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </nav>
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
          <div className="bg-white rounded-2xl elevation-3 overflow-hidden max-w-sm w-full animate-fade-in">
            <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"></div>
            <div className="p-5 space-y-4">
              <div className="h-6 bg-gray-200 rounded-lg w-3/4 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded-lg w-full animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded-lg w-5/6 animate-pulse"></div>
              <div className="flex gap-3 pt-4">
                <div className="h-12 bg-gray-200 rounded-full flex-1 animate-pulse"></div>
                <div className="h-12 bg-gray-300 rounded-full flex-1 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 elevation-3">
          <div className="bg-white px-6 py-3 rounded-full">
            <p className="text-sm font-medium text-pink-500 animate-pulse">Finding matches...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* FlutterFlow-style Material AppBar */}
      <nav className="bg-white elevation-2 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <div className="flex gap-2">
              <button
                onClick={() => router.push('/matches')}
                className="px-4 py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 rounded-full hover:bg-pink-50 font-medium"
              >
                Matches
              </button>
              <button
                onClick={async () => {
                  await fetch('/api/auth/logout', { method: 'POST' });
                  router.push('/login');
                }}
                className="px-4 py-2 bg-white elevation-1 hover:elevation-2 text-gray-700 rounded-full transition-all duration-200 font-medium border border-gray-200 active:scale-95"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Material Snackbar for Match notification */}
      {matchNotification && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-4 rounded-2xl elevation-5 flex items-center gap-3">
            <Sparkles className="w-5 h-5" />
            <div>
              <p className="font-bold">It's a Match!</p>
              <p className="text-xs opacity-90">You both liked each other</p>
            </div>
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        {currentProfile ? (
          <ProfileCard
            profile={currentProfile}
            onLike={handleLike}
            onPass={handlePass}
          />
        ) : (
          <div className="text-center max-w-md animate-scale-in">
            <div className="bg-white rounded-2xl elevation-3 p-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                No More Profiles
              </h2>
              <p className="text-gray-600 text-sm mb-6">
                You've seen all available profiles. Check back later for new matches!
              </p>
              <button
                onClick={() => router.push('/matches')}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full elevation-2 hover:elevation-3 font-semibold transition-all duration-200 active:scale-95"
              >
                View Matches
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Material Bottom indicator chip */}
      {profiles.length > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 elevation-3">
          <div className="bg-white px-5 py-2.5 rounded-full border border-gray-200">
            <p className="text-xs font-medium text-gray-700">
              {currentIndex} / {profiles.length} <span className="text-pink-500">profiles</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
