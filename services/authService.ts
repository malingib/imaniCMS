import { supabase } from '../lib/supabaseClient';
import { User, UserRole } from '../types';

/**
 * Authentication Service
 * Handles user login, signup, password reset, and session management
 */

interface SignUpData {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
}

interface LoginResponse {
  user: User;
  session: string | null;
}

/**
 * Sign up a new user
 */
export const signUp = async (data: SignUpData): Promise<LoginResponse> => {
  try {
    console.log('[v0] Attempting signup for email:', data.email);
    
    // Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (authError) {
      console.error('[v0] Signup error:', authError);
      throw new Error(authError.message || 'Failed to sign up');
    }

    if (!authData.user) {
      throw new Error('No user returned from signup');
    }

    // Create user profile in database
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .insert([
        {
          id: authData.user.id,
          name: data.name,
          email: data.email,
          role: data.role || UserRole.MEMBER,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (profileError) {
      console.error('[v0] Profile creation error:', profileError);
      throw new Error('Failed to create user profile');
    }

    return {
      user: {
        id: userProfile.id,
        name: userProfile.name,
        role: userProfile.role,
        avatar: userProfile.avatar_url || '',
        memberId: userProfile.memberId,
        branch: userProfile.branch,
      },
      session: authData.session?.access_token || null,
    };
  } catch (error) {
    console.error('[v0] SignUp failed:', error);
    throw error;
  }
};

/**
 * Log in an existing user
 */
export const logIn = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    console.log('[v0] Attempting login for email:', email);

    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      console.error('[v0] Login error:', authError);
      throw new Error(authError.message || 'Invalid credentials');
    }

    if (!authData.user) {
      throw new Error('No user returned from login');
    }

    // Get user profile
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (profileError) {
      console.error('[v0] Profile fetch error:', profileError);
      throw new Error('Failed to fetch user profile');
    }

    return {
      user: {
        id: userProfile.id,
        name: userProfile.name,
        role: userProfile.role,
        avatar: userProfile.avatar_url || '',
        memberId: userProfile.memberId,
        branch: userProfile.branch,
      },
      session: authData.session?.access_token || null,
    };
  } catch (error) {
    console.error('[v0] Login failed:', error);
    throw error;
  }
};

/**
 * Log out the current user
 */
export const logOut = async (): Promise<void> => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    console.log('[v0] User logged out successfully');
  } catch (error) {
    console.error('[v0] Logout error:', error);
    throw error;
  }
};

/**
 * Get current authenticated user session
 */
export const getCurrentSession = async (): Promise<LoginResponse | null> => {
  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      console.error('[v0] Session fetch error:', sessionError);
      return null;
    }

    if (!sessionData.session?.user) {
      return null;
    }

    // Get user profile
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', sessionData.session.user.id)
      .single();

    if (profileError) {
      console.error('[v0] Profile fetch error:', profileError);
      return null;
    }

    return {
      user: {
        id: userProfile.id,
        name: userProfile.name,
        role: userProfile.role,
        avatar: userProfile.avatar_url || '',
        memberId: userProfile.memberId,
        branch: userProfile.branch,
      },
      session: sessionData.session.access_token,
    };
  } catch (error) {
    console.error('[v0] Get session error:', error);
    return null;
  }
};

/**
 * Reset password for user
 */
export const resetPassword = async (email: string): Promise<void> => {
  try {
    console.log('[v0] Requesting password reset for:', email);

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      console.error('[v0] Password reset error:', error);
      throw new Error(error.message || 'Failed to send reset email');
    }

    console.log('[v0] Password reset email sent');
  } catch (error) {
    console.error('[v0] Reset password failed:', error);
    throw error;
  }
};

/**
 * Update user password
 */
export const updatePassword = async (newPassword: string): Promise<void> => {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      console.error('[v0] Password update error:', error);
      throw new Error(error.message || 'Failed to update password');
    }

    console.log('[v0] Password updated successfully');
  } catch (error) {
    console.error('[v0] Update password failed:', error);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (userId: string, updates: Partial<User>): Promise<User> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('[v0] Profile update error:', error);
      throw new Error(error.message || 'Failed to update profile');
    }

    return {
      id: data.id,
      name: data.name,
      role: data.role,
      avatar: data.avatar_url || '',
      memberId: data.memberId,
      branch: data.branch,
    };
  } catch (error) {
    console.error('[v0] Update profile failed:', error);
    throw error;
  }
};

/**
 * Verify email token (for password reset)
 */
export const verifyEmailToken = async (type: 'recovery' | 'email_change', token: string): Promise<void> => {
  try {
    const { error } = await supabase.auth.verifyOtp({
      email: '',
      token,
      type,
    });

    if (error) {
      console.error('[v0] Email verification error:', error);
      throw new Error(error.message || 'Failed to verify email');
    }

    console.log('[v0] Email verified successfully');
  } catch (error) {
    console.error('[v0] Verify email failed:', error);
    throw error;
  }
};
