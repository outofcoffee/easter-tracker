/**
 * Configuration Module
 *
 * Main entry point for all configuration exports.
 */

// Export the holiday configuration and related utilities
export {
  holidayConfig,
  holidayId,
  holidayName,
  holidayDate,
  holidayMessages,
  holidayColors,
  holidayAssets,
  holidayAnimations,
  holidayDeliveryItems,
  holidayIncomingItems,
  holidaySleepingDecorations,
  holidayFacts,
  holidayJokes,
  holidayQuizzes,
  holidayItemsDeliveredName,
  holidayPeoplePerItem,
  getRandomFact,
  getFactForCountry,
  getRandomJoke,
  getRandomQuiz,
} from './holidays';

// Export types
export type { HolidayConfig, HolidayFact, HolidayJoke, HolidayQuiz } from './holiday.types';
