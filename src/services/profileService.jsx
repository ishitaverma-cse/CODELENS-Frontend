import { supabase } from '../lib/supabase';

// Get the current user's profile
export const getMyProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;

  return data;
};

// Update the current user's profile
export const updateMyProfile = async (userId, profileData) => {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      full_name: profileData.full_name,
      avatar_url: profileData.avatar_url || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;

  return data;
};
