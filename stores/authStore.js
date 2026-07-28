import { create } from 'zustand';
import { supabase } from '../services/supabase';

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  session: null,
  isLoading: true,
  tempRegData: null,
  pendingRole: 'customer',
  appMode: null, // 🚀 नया: यह ट्रैक करेगा कि यूज़र ने किस ऐप (Customer/Tech) में लॉगिन किया है

  setTempRegData: (data) => set({ tempRegData: data }),
  
  // अगर कभी ऐप के अंदर से मोड स्विच करना हो
  setAppMode: (mode) => set({ appMode: mode }), 

  checkUser: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
        
        // 🚀 अगर ऐप रीस्टार्ट होता है, तो appMode सेट करें
        let currentAppMode = get().appMode;
        if (!currentAppMode) {
          // अगर वो सिर्फ टेक्नीशियन है तो tech, वरना डिफ़ॉल्ट customer
          currentAppMode = (profile?.role === 'technician') ? 'technician' : 'customer';
        }

        set({ session, user: session.user, profile, appMode: currentAppMode, isLoading: false });
      } else {
        set({ session: null, user: null, profile: null, appMode: null, isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },

  signInWithOtp: async (phone, requestedRole = 'customer') => {
    try {
      set({ pendingRole: requestedRole });

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('phone', phone)
        .maybeSingle();

      if (existingProfile) {
        const userRole = existingProfile.role || 'customer'; 
        if (userRole !== requestedRole && userRole !== 'both') {
          const roleName = requestedRole === 'technician' ? 'टेक्नीशियन' : 'कस्टमर';
          return { data: null, error: { message: `आप ${roleName} के रूप में रजिस्टर नहीं हैं। कृपया पहले रजिस्टर करें।` } };
        }
      } else {
        return { data: null, error: { message: "यह नंबर रजिस्टर नहीं है। कृपया पहले अकाउंट बनाएं।" } };
      }

      const { data, error } = await supabase.auth.signInWithOtp({
        phone: `+91${phone}`,
        options: { shouldCreateUser: false },
      });

      if (error) return { data: null, error };
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  registerWithOtp: async (phone, requestedRole = 'customer') => {
    try {
      set({ pendingRole: requestedRole });

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('phone', phone)
        .maybeSingle();

      if (existingProfile) {
        if (requestedRole === 'customer') {
          return { data: null, error: { message: "यह नंबर पहले से रजिस्टर्ड है। कृपया लॉगिन करें।" } };
        }
        
        if (requestedRole === 'technician' && (existingProfile.role === 'technician' || existingProfile.role === 'both')) {
          return { data: null, error: { message: "यह नंबर पहले से टेक्नीशियन के रूप में रजिस्टर्ड है।" } };
        }
      }

      const { data, error } = await supabase.auth.signInWithOtp({
        phone: `+91${phone}`,
      });

      if (error) return { data: null, error };
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  },

  verifyOtp: async (phone, otp, passedRole) => {
    try {
      const requestedRole = passedRole || get().pendingRole || 'customer';

      const { data, error } = await supabase.auth.verifyOtp({
        phone: `+91${phone}`,
        token: otp,      
        type: 'sms',     
      });

      if (error) return { data: null, error };

      if (data?.session) {
        const user = data.session.user;
        const regData = get().tempRegData;

        const { data: existingProfile } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();

        let finalRole = requestedRole;
        if (existingProfile && existingProfile.role) {
           if (existingProfile.role !== requestedRole && existingProfile.role !== 'both') {
             finalRole = 'both'; 
           } else {
             finalRole = existingProfile.role; 
           }
        }

        const profileData = {
          id: user.id,
          phone: phone,
          role: finalRole,
          updated_at: new Date(),
        };

        if (regData && (requestedRole === 'technician' || finalRole === 'both')) {
          if (regData.fullName) profileData.full_name = regData.fullName;
          if (regData.email) profileData.email = regData.email;
          if (regData.skill) profileData.skill = regData.skill;
          if (regData.experience) profileData.experience = regData.experience;
        }

        const { data: updatedProfile, error: upsertError } = await supabase
          .from('profiles')
          .upsert(profileData)
          .select()
          .maybeSingle();

        if (upsertError) {
          return { data: null, error: { message: "Profile Save Error: " + upsertError.message } };
        }

        // 🚀 यहाँ जादू है: लॉगिन होते ही हम appMode को सेट कर रहे हैं कि वो कहाँ से आया है!
        set({ 
          session: data.session, 
          user: user, 
          profile: updatedProfile, 
          tempRegData: null,
          appMode: requestedRole 
        });
      }

      return { data, error };
    } catch (error) {
      return { data: null, error };
    }
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ session: null, user: null, profile: null, pendingRole: 'customer', appMode: null });
  },
}));
