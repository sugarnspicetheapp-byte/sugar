// Utility functions for working with SQLite JSON fields

export function parseJsonField<T>(field: string | null): T {
  if (!field) return [] as T;
  try {
    return JSON.parse(field) as T;
  } catch {
    return [] as T;
  }
}

export function stringifyJsonField<T>(value: T): string {
  return JSON.stringify(value || []);
}

// Transform profile from DB format to API format
export function transformProfileFromDb(profile: any) {
  return {
    ...profile,
    photos: parseJsonField<string[]>(profile.photos),
    relationshipType: parseJsonField<string[]>(profile.relationshipType),
    lifestyle: parseJsonField<string[]>(profile.lifestyle),
    interests: parseJsonField<string[]>(profile.interests),
    preferredGender: parseJsonField<string[]>(profile.preferredGender),
    preferredRelationType: parseJsonField<string[]>(profile.preferredRelationType),
  };
}

// Transform profile from API format to DB format
export function transformProfileToDb(profile: any) {
  return {
    ...profile,
    photos: stringifyJsonField(profile.photos),
    relationshipType: stringifyJsonField(profile.relationshipType),
    lifestyle: stringifyJsonField(profile.lifestyle),
    interests: stringifyJsonField(profile.interests),
    preferredGender: stringifyJsonField(profile.preferredGender),
    preferredRelationType: stringifyJsonField(profile.preferredRelationType),
  };
}
