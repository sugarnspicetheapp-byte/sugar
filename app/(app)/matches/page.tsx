'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Logo from '@/components/shared/Logo';
import { Heart, MapPin, ArrowLeft } from 'lucide-react';
import { calculateAge } from '@/lib/utils';

export default function MatchesPage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/matches');

      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        throw new Error('Failed to fetch matches');
      }

      const data = await response.json();
      setMatches(data.matches || []);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white elevation-2 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                <Logo size="md" />
              </div>
              <div className="flex gap-2">
                <div className="w-24 h-10 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="w-20 h-10 bg-gray-200 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </nav>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl elevation-2 overflow-hidden animate-fade-in">
                <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"></div>
                <div className="p-4 space-y-3">
                  <div className="h-6 bg-gray-200 rounded-lg w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded-lg w-1/2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded-lg w-full animate-pulse"></div>
                  <div className="h-3 bg-gray-200 rounded-lg w-2/3 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* FlutterFlow-style Material AppBar */}
      <nav className="bg-white elevation-2 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/discover')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <Logo size="md" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => router.push('/discover')}
                className="px-4 py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 rounded-full hover:bg-pink-50 font-medium"
              >
                Discover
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

      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {matches.length === 0 ? (
          <div className="text-center max-w-md mx-auto mt-16 animate-scale-in">
            <div className="bg-white rounded-2xl elevation-3 p-12">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                No Matches Yet
              </h2>
              <p className="text-gray-600 text-sm mb-6">
                Start swiping to find your perfect match!
              </p>
              <button
                onClick={() => router.push('/discover')}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full elevation-2 hover:elevation-3 font-semibold transition-all duration-200 active:scale-95"
              >
                Start Discovering
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map((match) => {
              const profile = match.matchedUser.profile;
              if (!profile) return null;

              const age = calculateAge(new Date(profile.dateOfBirth));
              const photos = Array.isArray(profile.photos) ? profile.photos : [];
              const primaryPhoto = profile.primaryPhoto || photos[0] || '/placeholder-avatar.jpg';

              return (
                <div
                  key={match.id}
                  className="bg-white rounded-2xl elevation-2 hover-lift overflow-hidden cursor-pointer animate-scale-in"
                >
                  {/* Photo */}
                  <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden group">
                    <Image
                      src={primaryPhoto}
                      alt={profile.displayName}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* Match badge - Material chip */}
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 elevation-2">
                      <Heart className="w-3 h-3 fill-white" />
                      Match
                    </div>
                  </div>

                  {/* Profile info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {profile.displayName}, {age}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                      <MapPin className="w-3 h-3 text-pink-500" />
                      <span>{profile.city}, {profile.state}</span>
                    </div>

                    {profile.bio && (
                      <p className="text-gray-600 text-xs line-clamp-2 mb-3 leading-relaxed">
                        {profile.bio}
                      </p>
                    )}

                    <div className="pt-3 border-t border-gray-100">
                      <div className="text-xs text-gray-500 text-center">
                        Matched {new Date(match.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {matches.length > 0 && (
          <div className="mt-6 text-center">
            <div className="inline-block bg-white elevation-1 px-5 py-2 rounded-full border border-gray-200">
              <p className="text-xs font-medium text-gray-700">
                {matches.length} match{matches.length !== 1 ? 'es' : ''}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
