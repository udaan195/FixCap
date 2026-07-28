// stores/homeStore.js
import { create } from 'zustand';
import { supabase } from '../services/supabase';

export const useHomeStore = create((set) => ({
  userName: 'User',
  recentServices: [],
  isLoading: true,

  fetchHomeData: async () => {
    set({ isLoading: true });
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. प्रोफाइल से असली नाम मँगाएँ
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();

      // 2. रीसेंट सर्विसेज़ मँगाएँ
      const { data: services } = await supabase
        .from('services')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(3);

      set({ 
        userName: profile?.full_name || 'User', 
        recentServices: services || [], 
        isLoading: false 
      });
    } catch (error) {
      console.error("Error fetching home data:", error);
      set({ isLoading: false });
    }
  }
}));
