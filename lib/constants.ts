import { Gender, UserRole, RelationType, BudgetRange } from "@prisma/client";

export const APP_NAME = "Sugar";
export const APP_DESCRIPTION = "Modern Dating for Generous Relationships";

// Gender options
export const GENDER_OPTIONS = [
  { value: Gender.MALE, label: "Male" },
  { value: Gender.FEMALE, label: "Female" },
  { value: Gender.NON_BINARY, label: "Non-Binary" },
  { value: Gender.OTHER, label: "Other" },
];

// User role options
export const ROLE_OPTIONS = [
  {
    value: UserRole.SEEKING,
    label: "Seeking",
    description: "Looking for a sugar daddy/mama",
  },
  {
    value: UserRole.PROVIDING,
    label: "Providing",
    description: "Willing to be a sugar daddy/mama",
  },
];

// Relationship type options
export const RELATIONSHIP_TYPE_OPTIONS = [
  {
    value: RelationType.SHORT_TERM,
    label: "Short Term",
    description: "Casual, fun experiences",
  },
  {
    value: RelationType.LONG_TERM,
    label: "Long Term",
    description: "Serious, committed relationship",
  },
  {
    value: RelationType.CASUAL,
    label: "Casual",
    description: "No strings attached",
  },
  {
    value: RelationType.EXCLUSIVE,
    label: "Exclusive",
    description: "Monogamous relationship",
  },
  {
    value: RelationType.OPEN,
    label: "Open",
    description: "Non-monogamous relationship",
  },
];

// Budget range options
export const BUDGET_RANGE_OPTIONS = [
  {
    value: BudgetRange.MINIMAL,
    label: "Minimal",
    description: "< $1k/month",
  },
  {
    value: BudgetRange.MODERATE,
    label: "Moderate",
    description: "$1k-$3k/month",
  },
  {
    value: BudgetRange.GENEROUS,
    label: "Generous",
    description: "$3k-$5k/month",
  },
  {
    value: BudgetRange.LUXURY,
    label: "Luxury",
    description: "$5k-$10k/month",
  },
  {
    value: BudgetRange.ULTRA_LUXURY,
    label: "Ultra Luxury",
    description: "> $10k/month",
  },
];

// Lifestyle options
export const LIFESTYLE_OPTIONS = [
  "Travel",
  "Fine Dining",
  "Shopping",
  "Fashion",
  "Fitness",
  "Wellness",
  "Golf",
  "Sailing",
  "Art",
  "Music",
  "Theater",
  "Sports",
  "Technology",
  "Business",
  "Philanthropy",
  "Nightlife",
  "Adventure",
  "Luxury Living",
];

// Interest options
export const INTEREST_OPTIONS = [
  "Yoga",
  "Photography",
  "Wine Tasting",
  "Cooking",
  "Reading",
  "Art Collecting",
  "Painting",
  "Poetry",
  "Meditation",
  "Basketball",
  "Tennis",
  "Swimming",
  "Hiking",
  "Skiing",
  "Dancing",
  "Concerts",
  "Movies",
  "Gaming",
];

// US States
export const US_STATES = [
  { value: "AL", label: "Alabama" },
  { value: "AK", label: "Alaska" },
  { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" },
  { value: "CA", label: "California" },
  { value: "CO", label: "Colorado" },
  { value: "CT", label: "Connecticut" },
  { value: "DE", label: "Delaware" },
  { value: "FL", label: "Florida" },
  { value: "GA", label: "Georgia" },
  { value: "HI", label: "Hawaii" },
  { value: "ID", label: "Idaho" },
  { value: "IL", label: "Illinois" },
  { value: "IN", label: "Indiana" },
  { value: "IA", label: "Iowa" },
  { value: "KS", label: "Kansas" },
  { value: "KY", label: "Kentucky" },
  { value: "LA", label: "Louisiana" },
  { value: "ME", label: "Maine" },
  { value: "MD", label: "Maryland" },
  { value: "MA", label: "Massachusetts" },
  { value: "MI", label: "Michigan" },
  { value: "MN", label: "Minnesota" },
  { value: "MS", label: "Mississippi" },
  { value: "MO", label: "Missouri" },
  { value: "MT", label: "Montana" },
  { value: "NE", label: "Nebraska" },
  { value: "NV", label: "Nevada" },
  { value: "NH", label: "New Hampshire" },
  { value: "NJ", label: "New Jersey" },
  { value: "NM", label: "New Mexico" },
  { value: "NY", label: "New York" },
  { value: "NC", label: "North Carolina" },
  { value: "ND", label: "North Dakota" },
  { value: "OH", label: "Ohio" },
  { value: "OK", label: "Oklahoma" },
  { value: "OR", label: "Oregon" },
  { value: "PA", label: "Pennsylvania" },
  { value: "RI", label: "Rhode Island" },
  { value: "SC", label: "South Carolina" },
  { value: "SD", label: "South Dakota" },
  { value: "TN", label: "Tennessee" },
  { value: "TX", label: "Texas" },
  { value: "UT", label: "Utah" },
  { value: "VT", label: "Vermont" },
  { value: "VA", label: "Virginia" },
  { value: "WA", label: "Washington" },
  { value: "WV", label: "West Virginia" },
  { value: "WI", label: "Wisconsin" },
  { value: "WY", label: "Wyoming" },
];

// Distance options (in km)
export const DISTANCE_OPTIONS = [
  { value: 10, label: "10 km" },
  { value: 25, label: "25 km" },
  { value: 50, label: "50 km" },
  { value: 100, label: "100 km" },
  { value: 250, label: "250 km" },
  { value: 500, label: "500 km" },
];

// Age range options
export const AGE_MIN = 18;
export const AGE_MAX = 100;

// Photo limits
export const MAX_PHOTOS = 6;
export const MIN_PHOTOS = 1;
