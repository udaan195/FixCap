import { create } from 'zustand';

export const useAppStore = create((set) => ({
  language: 'en', // डिफ़ॉल्ट भाषा English
  setLanguage: (lang) => set({ language: lang }),
  
  // एक छोटा सा फंक्शन जो चुनी हुई भाषा के हिसाब से टेक्स्ट देगा
  getText: (key) => {
    return (state) => {
      const currentLang = state.language;
      return require('../constants/translations').strings[currentLang][key] || key;
    };
  }
}));
