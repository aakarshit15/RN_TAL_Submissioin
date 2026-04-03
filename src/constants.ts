export const LAYOUT = {
  // Border Radius
  BORDER_RADIUS_SMALL: 8,
  BORDER_RADIUS_MEDIUM: 12,
  BORDER_RADIUS_LARGE: 16,
  BORDER_RADIUS_EXTRA_LARGE: 24,
  BORDER_RADIUS_FULL: 20,

  // Close Button
  CLOSE_BUTTON_SIZE: 40,
  CLOSE_BUTTON_ICON_SIZE: 16,

  // Card Dimensions
  CARD_SHADOW_OFFSET: 8,
  BADGE_SHADOW_OFFSET: 4,

  // Gloss Overlay
  GLOSS_STRIPE_WIDTH_SMALL: 15,
  GLOSS_STRIPE_WIDTH_MEDIUM: 25,
  GLOSS_STRIPE_WIDTH_LARGE: 35,
  GLOSS_OVERLAY_OPACITY: 0.35,
  GLOSS_OVERLAY_VERTICAL_OFFSET: 50,

  // Icon and Image Sizes
  ICON_SIZE_SMALL: 16,
  ICON_SIZE_MEDIUM: 18,
  ICON_SIZE_LARGE: 20,
  ICON_SIZE_EXTRA_LARGE: 22,

  // Logo Dimensions
  LOGO_SIZE: 50,
  COMPANY_LOGO_SIZE: 32,

  // Stroke Widths
  BORDER_WIDTH_THIN: 1,
  BORDER_WIDTH_MEDIUM: 2,
  BORDER_WIDTH_THICK: 4,
} as const;

export const TIMINGS = {
  // Splash screen duration
  SPLASH_DURATION: 2000,

  // Tab animation duration
  TAB_ANIMATION_DURATION: 200,

  // General animation timing
  TRANSITION_FAST: 150,
  TRANSITION_NORMAL: 300,
  TRANSITION_SLOW: 500,
} as const;

export const Z_INDICES = {
  DEFAULT: 1,
  ELEVATED: 5,
  MODAL: 10,
  FLOATING: 100,
} as const;

export const DEFAULTS = {
  // Default question ID when none provided
  DEFAULT_QUESTION_ID: 'q1',

  // Tab defaults
  DEFAULT_ACTIVE_TAB: 'summary' as const,

  // Streak display
  DEFAULT_STREAK_COUNT: 0,
} as const;
