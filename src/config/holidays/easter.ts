import { HolidayConfig } from '../holiday.types';
import { easterFacts } from './easter.facts';
import { easterJokes } from './easter.jokes';
import { easterQuizzes } from './easter.quizzes';

/**
 * Easter Bunny Tracker Configuration
 */
export const easterConfig: HolidayConfig = {
  id: 'easter',
  name: 'Easter',

  date: {
    type: 'calculated',
    calculationAlgorithm: 'easter',
  },

  messages: {
    // Main title and subtitle
    title: 'Easter Bunny Tracker',
    subtitle: "Follow the Easter Bunny's journey around the world!",

    // Loading states
    loadingMessage: 'Loading the Easter Bunny Tracker...',

    // Progress tracker
    progressTitle: 'Easter Bunny Progress',
    itemsDeliveredLabel: 'Baskets Delivered',
    journeyCompleteLabel: 'Journey Complete',

    // Location info
    yourLocationTitle: 'Your Location',
    locationPermissionRequest:
      'Please enable location access in your browser settings to see when the Easter Bunny will visit you!',
    locationPrompt: 'Share your location to see when the Easter Bunny will visit you!',
    nearbyNotification: 'The Easter Bunny is in your area right now!',
    nearbySubMessage: 'Keep an eye out for Easter surprises!',
    visitedLabel: 'The Easter Bunny visited at approximately:',
    willVisitLabel: 'The Easter Bunny will visit at approximately:',
    hasVisitedMessage: 'The Easter Bunny has already visited near you!',
    calculatingVisit: 'Calculating when the Easter Bunny will visit you...',

    // Sleeping/off-season
    sleepingTitle: 'The Easter Bunny is Sleeping',
    sleepingDescription: 'The Easter Bunny is resting until the next Easter Sunday!',
    comeBackMessage: "Come back on {date} to track the bunny's journey!",
    sleepingFunFact:
      'The Easter Bunny works very hard one day a year, delivering baskets to children around the world! For the rest of the year, the bunny rests, prepares Easter eggs, and practices hopping skills.',

    // Active delivery
    deliveringMessage: (city: string, country: string) =>
      `The Easter Bunny is delivering baskets in ${city}, ${country}!`,
    deliveringSubMessage: 'Dropping off eggs and chocolate for the children!',
    travelingMessage: (fromCity: string, toCity: string) =>
      `The Easter Bunny is flying from ${fromCity} to ${toCity}!`,
    nextDeliveryMessage: (city: string, country: string) => `Next delivery: ${city}, ${country}`,

    // Popup
    characterName: 'Easter Bunny',
    popupDeliveringMessage: (city: string) => `Delivering baskets in ${city}!`,
    popupTravelingMessage: (fromCity: string, toCity: string) =>
      `Traveling from ${fromCity} to ${toCity}`,

    // Footer
    footerGreeting: 'Happy Easter! 🐰',
    footerDescription: "This is a fun educational project tracking the Easter Bunny's journey.",

    // Fun fact section
    funFactTitle: 'Easter Fact',

    // Joke section
    jokeTitle: 'Easter Joke',

    // Quiz section
    quizTitle: 'Easter Quiz',

    // Post-visit interactive question
    postVisitQuestion: {
      question: 'Did the Easter Bunny find the carrots?',
      yesButton: 'Yes!',
      noButton: 'No',
      yesResponse: 'Yum! The Easter Bunny loved munching on those crunchy carrots! Thank you!',
      noResponse: 'Maybe next year! The Easter Bunny would love some fresh carrots for energy!',
      responseEmoji: '🥕',
    },
  },

  colors: {
    primary: '#E8A0B0', // Soft rose - more sophisticated pink
    secondary: '#B8D4E8', // Soft sky blue - refined
    accent: '#F5E6A3', // Warm buttercream - softer yellow
    light: '#F8F4FF', // Very light lavender - clean background
    dark: '#4A3B5C', // Deep plum - better readability
    highlight: '#7EB89A', // Sage green - more refined
    gradient: 'linear-gradient(135deg, #F8E8EC 0%, #E8F4F8 50%, #F5F0E8 100%)', // Soft multi-tone gradient
  },

  assets: {
    characterImage: `${import.meta.env.BASE_URL}assets/icons8-easter-bunny-100.png`,
    characterAlt: 'Easter Bunny',
    themeColor: '#f3eac3',
  },

  animations: {
    movementAnimation: 'hop',
    movementKeyframes: {
      name: 'hop',
      keyframes: `
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      `,
    },
  },

  deliveryItems: [
    {
      type: 'egg',
      emoji: '🥚',
      fontSize: 16,
      borderRadius: '50%',
      colors: ['#FF9E80', '#FFCC80', '#FFE57F', '#CCFF90', '#80D8FF', '#CF93D9'],
      size: 28,
    },
    {
      type: 'basket',
      emoji: '🧺',
      fontSize: 20,
      borderRadius: '30%',
      colors: ['#FFCC80', '#FFFDE7', '#F8BBD0', '#C5CAE9', '#B2DFDB'],
      size: 36,
    },
    {
      type: 'candy',
      emoji: '🍬',
      fontSize: 15,
      borderRadius: '45%',
      colors: ['#F48FB1', '#EC407A', '#E91E63', '#D81B60', '#F06292'],
      size: 26,
    },
  ],

  sleepingDecorations: {
    characterEmoji: '🐰',
    sleepEmoji: '💤',
    decorationEmojis: ['🥚', '🥚'],
    accentEmoji: '🥕',
  },

  facts: easterFacts,

  jokes: easterJokes,

  quizzes: easterQuizzes,

  itemsDeliveredName: 'Baskets',
  peoplePerItem: 4,
};
