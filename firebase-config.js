// Firebase Configuration for VST Cultural Club
// This file contains the Firebase configuration that can be imported by other files

export const firebaseConfig = {
    apiKey: "AIzaSyAwnDJOEuoerTa_uW0bX8_253hvEjn3Qu4",
    authDomain: "society-cultural-club.firebaseapp.com",
    projectId: "society-cultural-club",
    storageBucket: "society-cultural-club.firebasestorage.app",
    messagingSenderId: "25408773913",
    appId: "1:25408773913:web:2a319f3e52e59c12e4ef88",
    measurementId: "G-970NX6S9PZ"
};

// Society mapping for consistent naming
export const societies = {
    'DanceSociety': { name: 'Rhythmix', element: 'dance', icon: '💃' },
    'MusicSociety': { name: 'Vibraag', element: 'music', icon: '🎵' },
    'MediaAndEditing': { name: 'CINEVERSE', element: 'media', icon: '🎬' },
    'ArtAndLiterature': { name: 'Canvasion', element: 'art', icon: '🎨' },
    'FilmAndMedia': { name: 'WORDSMITHS', element: 'film', icon: '📝' },
    'Debate': { name: 'Thinkspire', element: 'debate', icon: '🗣️' }
};

// Maximum society selection limit
export const MAX_SOCIETIES = 3;

// Admin credentials (for reference)
export const adminCredentials = {
    email: 'sidhantpande222@gmail.com',
    password: 'Sidhant908@'
};

console.log('🔥 Firebase configuration loaded');
