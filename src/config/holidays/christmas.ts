import { HolidayConfig } from '../holiday.types';
import { christmasFacts } from './christmas.facts';
import { christmasJokes } from './christmas.jokes';
import { christmasQuizzes } from './christmas.quizzes';

/**
 * Santa Tracker Configuration
 */
export const christmasConfig: HolidayConfig = {
  id: 'christmas',
  name: 'Christmas',

  date: {
    type: 'fixed',
    fixedMonth: 12,
    fixedDay: 25,
  },

  messages: {
    // Main title and subtitle
    title: 'Santa Tracker',
    subtitle: "Follow Santa's journey around the world!",

    // Loading states
    loadingMessage: 'Loading the Santa Tracker...',

    // Progress tracker
    progressTitle: 'Santa Progress',
    itemsDeliveredLabel: 'Presents Delivered',
    journeyCompleteLabel: 'Journey Complete',

    // Location info
    yourLocationTitle: 'Your Location',
    locationPermissionRequest:
      'Please enable location access in your browser settings to see when Santa will visit you!',
    locationPrompt: 'Share your location to see when Santa will visit you!',
    nearbyNotification: 'Santa is in your area right now!',
    nearbySubMessage: 'Keep an eye out for Christmas magic!',
    visitedLabel: 'Santa visited at approximately:',
    willVisitLabel: 'Santa will visit at approximately:',
    hasVisitedMessage: 'Santa has already visited near you!',
    calculatingVisit: 'Calculating when Santa will visit you...',

    // Sleeping/off-season
    sleepingTitle: 'Santa is at the North Pole',
    sleepingDescription: 'Santa and his elves are busy preparing for next Christmas!',
    comeBackMessage: 'Come back on {date} to track Santa\'s journey!',
    sleepingFunFact:
      'Santa Claus works all year round at the North Pole! The elves are busy making toys, checking the naughty and nice list, and feeding the reindeer. On Christmas Eve, Santa delivers presents to children all around the world!',

    // Active delivery
    deliveringMessage: (city: string, country: string) =>
      `Santa is delivering presents in ${city}, ${country}!`,
    deliveringSubMessage: 'Leaving gifts under the tree for good children!',
    travelingMessage: (fromCity: string, toCity: string) =>
      `Santa is flying from ${fromCity} to ${toCity}!`,
    nextDeliveryMessage: (city: string, country: string) => `Next stop: ${city}, ${country}`,

    // Popup
    characterName: 'Santa Claus',
    popupDeliveringMessage: (city: string) => `Delivering presents in ${city}!`,
    popupTravelingMessage: (fromCity: string, toCity: string) =>
      `Flying from ${fromCity} to ${toCity}`,

    // Footer
    footerGreeting: 'Merry Christmas! 🎅',
    footerDescription: "This is a fun educational project tracking Santa's journey.",

    // Fun fact section
    funFactTitle: 'Christmas Fact',

    // Joke section
    jokeTitle: 'Christmas Joke',

    // Quiz section
    quizTitle: 'Christmas Quiz',

    // Post-visit interactive question
    postVisitQuestion: {
      question: 'Did Santa eat the cookies?',
      yesButton: 'Yes!',
      noButton: 'No',
      yesResponse: 'Ho ho ho! Santa loved the cookies and milk! Thank you for being so thoughtful!',
      noResponse: 'Maybe next year! Santa would love some cookies and milk to fuel his journey!',
      responseEmoji: '🍪',
    },
  },

  colors: {
    primary: '#C41E3A', // Cardinal red - rich and elegant
    secondary: 'rgb(101 153 105)', // Deep forest green - sophisticated
    accent: '#D4AF37', // Old gold - refined metallic
    light: '#FAFBFC', // Clean off-white
    dark: '#2D1810', // Deep espresso - excellent readability
    highlight: '#5C9EAD', // Winter teal - modern accent
    gradient: 'linear-gradient(135deg, #F5E6E8 0%, #E8F0E8 50%, #FDF8E8 100%)', // Warm holiday gradient
  },

  assets: {
    characterImage: `${import.meta.env.BASE_URL}assets/santa-sleigh-100.png`,
    characterAlt: 'Santa Claus',
    backingTrack: {
      src: `${import.meta.env.BASE_URL}assets/santa-sleigh-path.mp3`,
      title: "Santa's Sleigh Path",
    },
    themeColor: '#DC143C',
  },

  animations: {
    movementAnimation: 'fly',
    movementKeyframes: {
      name: 'fly',
      keyframes: `
        0%, 100% { transform: translateY(0) rotate(-2deg); }
        50% { transform: translateY(-8px) rotate(2deg); }
      `,
    },
  },

  deliveryItems: [
    {
      type: 'present',
      emoji: '🎁',
      fontSize: 18,
      borderRadius: '15%',
      colors: ['#DC143C', '#228B22', '#FFD700', '#4169E1', '#9932CC'],
      size: 32,
    },
    {
      type: 'stocking',
      emoji: '🧦',
      fontSize: 16,
      borderRadius: '40%',
      colors: ['#DC143C', '#FFFAFA', '#228B22', '#FFD700'],
      size: 28,
    },
    {
      type: 'candy-cane',
      emoji: '🍭',
      fontSize: 15,
      borderRadius: '45%',
      colors: ['#DC143C', '#FFFAFA', '#FF69B4', '#98FB98'],
      size: 26,
    },
  ],

  incomingItems: {
    enabled: true,
    emoji: '🥧',
    label: 'Mince Pies Eaten',
    size: 28,
    backgroundColor: '#DEB887',
    borderColor: '#8B4513',
    spawnIntervalCity: 6000,
    spawnIntervalLand: 6000,
    itemsPerDelivery: 10,
  },

  sleepingDecorations: {
    characterEmoji: '🎅',
    sleepEmoji: '❄️',
    decorationEmojis: ['🎄', '🎁'],
    accentEmoji: '⭐',
  },

  facts: christmasFacts,

  jokes: christmasJokes,

  quizzes: christmasQuizzes,

  itemsDeliveredName: 'Presents',
  peoplePerItem: 3,
};
