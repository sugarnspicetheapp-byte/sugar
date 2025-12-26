'use client';

import Image from 'next/image';
import { Heart, X, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { calculateAge } from '@/lib/utils';

interface ProfileCardProps {
  profile: any;
  onLike: () => void;
  onPass: () => void;
}

export default function ProfileCard({ profile, onLike, onPass }: ProfileCardProps) {
  const age = calculateAge(new Date(profile.dateOfBirth));
  const photos = Array.isArray(profile.photos) ? profile.photos : [];
  const primaryPhoto = profile.primaryPhoto || photos[0] || '/placeholder-avatar.jpg';

  return (
    <div className="bg-white rounded-2xl elevation-4 hover-lift overflow-hidden max-w-sm w-full animate-scale-in">
      {/* Photo - FlutterFlow style with rounded top */}
      <div className="relative h-96 bg-gradient-to-br from-rose-100 via-pink-100 to-orange-100 overflow-hidden">
        <Image
          src={primaryPhoto}
          alt={profile.displayName}
          fill
          className="object-cover transition-transform duration-300 hover:scale-110"
          unoptimized
        />

        {/* Material gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Basic info overlay - Material Design style */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h2 className="text-3xl font-bold mb-2 tracking-tight">
            {profile.displayName}, {age}
          </h2>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <MapPin className="w-4 h-4" />
            <span>{profile.city}, {profile.state}</span>
          </div>
        </div>
      </div>

      {/* Profile details - FlutterFlow content container */}
      <div className="p-5 space-y-4">
        {/* Bio */}
        {profile.bio && (
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">{profile.bio}</p>
        )}

        {/* Occupation & Education - Material info chips */}
        <div className="space-y-2">
          {profile.occupation && (
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
              <Briefcase className="w-4 h-4 text-pink-500" />
              <span className="text-sm text-gray-700">{profile.occupation}</span>
            </div>
          )}

          {profile.education && (
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
              <GraduationCap className="w-4 h-4 text-pink-500" />
              <span className="text-sm text-gray-700">{profile.education}</span>
            </div>
          )}
        </div>

        {/* Budget Range - Material card */}
        {profile.budgetRange && (
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 elevation-1">
            <p className="text-sm font-medium text-gray-700">
              Budget: <span className="text-pink-600 font-bold">{profile.budgetRange}</span>
            </p>
          </div>
        )}

        {/* Interests - Material chips */}
        {profile.interests && profile.interests.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {profile.interests.slice(0, 5).map((interest: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-pink-100 hover:text-pink-700 transition-colors duration-200"
              >
                {interest}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons - FlutterFlow elevated buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={onPass}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white elevation-2 hover:elevation-3 text-gray-700 rounded-full transition-all duration-200 font-semibold border border-gray-200 hover:border-gray-300 active:scale-95 ripple"
          >
            <X className="w-5 h-5" />
            Pass
          </button>
          <button
            onClick={onLike}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 elevation-3 hover:elevation-4 text-white rounded-full transition-all duration-200 font-semibold active:scale-95 ripple"
          >
            <Heart className="w-5 h-5 fill-white" />
            Like
          </button>
        </div>
      </div>
    </div>
  );
}
