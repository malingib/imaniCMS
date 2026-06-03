import { supabase } from '../lib/supabaseClient';
import { Member, Transaction, ChurchEvent, MemberActivity, AuditLog, StewardshipPledge } from '../types';

// ============================================
// MEMBERS SERVICE
// ============================================

export const memberService = {
  // Get all members
  async getAllMembers(): Promise<Member[]> {
    try {
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching members:', error);
      throw error;
    }
  },

  // Get single member
  async getMemberById(id: string): Promise<Member | null> {
    try {
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('id', id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data || null;
    } catch (error) {
      console.error('[v0] Error fetching member:', error);
      throw error;
    }
  },

  // Create member
  async createMember(member: Omit<Member, 'id'>): Promise<Member> {
    try {
      const { data, error } = await supabase
        .from('members')
        .insert([member])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error creating member:', error);
      throw error;
    }
  },

  // Update member
  async updateMember(id: string, updates: Partial<Member>): Promise<Member> {
    try {
      const { data, error } = await supabase
        .from('members')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error updating member:', error);
      throw error;
    }
  },

  // Delete member
  async deleteMember(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('members')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('[v0] Error deleting member:', error);
      throw error;
    }
  },

  // Search members by name or phone
  async searchMembers(query: string): Promise<Member[]> {
    try {
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .or(`firstName.ilike.%${query}%,lastName.ilike.%${query}%,phone.ilike.%${query}%`)
        .limit(20);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error searching members:', error);
      throw error;
    }
  },
};

// ============================================
// TRANSACTIONS SERVICE
// ============================================

export const transactionService = {
  // Get all transactions
  async getAllTransactions(): Promise<Transaction[]> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching transactions:', error);
      throw error;
    }
  },

  // Get transactions by member
  async getTransactionsByMember(memberId: string): Promise<Transaction[]> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('memberId', memberId)
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching member transactions:', error);
      throw error;
    }
  },

  // Get transactions by date range
  async getTransactionsByDateRange(startDate: string, endDate: string): Promise<Transaction[]> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .gte('date', startDate)
        .lte('date', endDate)
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching transactions by date:', error);
      throw error;
    }
  },

  // Create transaction
  async createTransaction(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([transaction])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error creating transaction:', error);
      throw error;
    }
  },

  // Update transaction
  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error updating transaction:', error);
      throw error;
    }
  },

  // Delete transaction
  async deleteTransaction(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('[v0] Error deleting transaction:', error);
      throw error;
    }
  },
};

// ============================================
// EVENTS SERVICE
// ============================================

export const eventService = {
  // Get all events
  async getAllEvents(): Promise<ChurchEvent[]> {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching events:', error);
      throw error;
    }
  },

  // Get upcoming events
  async getUpcomingEvents(limit = 10): Promise<ChurchEvent[]> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .gte('date', today)
        .order('date', { ascending: true })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching upcoming events:', error);
      throw error;
    }
  },

  // Get single event
  async getEventById(id: string): Promise<ChurchEvent | null> {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data || null;
    } catch (error) {
      console.error('[v0] Error fetching event:', error);
      throw error;
    }
  },

  // Create event
  async createEvent(event: Omit<ChurchEvent, 'id'>): Promise<ChurchEvent> {
    try {
      const { data, error } = await supabase
        .from('events')
        .insert([event])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error creating event:', error);
      throw error;
    }
  },

  // Update event
  async updateEvent(id: string, updates: Partial<ChurchEvent>): Promise<ChurchEvent> {
    try {
      const { data, error } = await supabase
        .from('events')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error updating event:', error);
      throw error;
    }
  },

  // Delete event
  async deleteEvent(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('[v0] Error deleting event:', error);
      throw error;
    }
  },

  // Add member to event attendance
  async addEventAttendance(eventId: string, memberId: string): Promise<void> {
    try {
      // Get current event
      const event = await this.getEventById(eventId);
      if (!event) throw new Error('Event not found');

      // Add member to attendance if not already present
      const updatedAttendance = Array.from(new Set([...event.attendance, memberId]));

      await this.updateEvent(eventId, { attendance: updatedAttendance });
    } catch (error) {
      console.error('[v0] Error adding event attendance:', error);
      throw error;
    }
  },

  // Remove member from event attendance
  async removeEventAttendance(eventId: string, memberId: string): Promise<void> {
    try {
      const event = await this.getEventById(eventId);
      if (!event) throw new Error('Event not found');

      const updatedAttendance = event.attendance.filter(id => id !== memberId);
      await this.updateEvent(eventId, { attendance: updatedAttendance });
    } catch (error) {
      console.error('[v0] Error removing event attendance:', error);
      throw error;
    }
  },
};

// ============================================
// MEMBER ACTIVITIES SERVICE
// ============================================

export const memberActivityService = {
  // Get activities for member
  async getActivitiesByMember(memberId: string): Promise<MemberActivity[]> {
    try {
      const { data, error } = await supabase
        .from('member_activities')
        .select('*')
        .eq('memberId', memberId)
        .order('timestamp', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching member activities:', error);
      throw error;
    }
  },

  // Log activity
  async logActivity(activity: Omit<MemberActivity, 'id'>): Promise<MemberActivity> {
    try {
      const { data, error } = await supabase
        .from('member_activities')
        .insert([activity])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error logging activity:', error);
      throw error;
    }
  },
};

// ============================================
// AUDIT LOGS SERVICE
// ============================================

export const auditLogService = {
  // Get all audit logs
  async getAllAuditLogs(): Promise<AuditLog[]> {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .select('*')
        .order('timestamp', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching audit logs:', error);
      throw error;
    }
  },

  // Create audit log
  async logAction(log: Omit<AuditLog, 'id'>): Promise<AuditLog> {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .insert([log])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error logging audit action:', error);
      throw error;
    }
  },
};

// ============================================
// STEWARDSHIP PLEDGES SERVICE
// ============================================

export const stewardshipService = {
  // Get pledges for member
  async getPledgesByMember(memberId: string): Promise<StewardshipPledge[]> {
    try {
      const { data, error } = await supabase
        .from('stewardship_pledges')
        .select('*')
        .eq('memberId', memberId)
        .order('startDate', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('[v0] Error fetching pledges:', error);
      throw error;
    }
  },

  // Create pledge
  async createPledge(pledge: Omit<StewardshipPledge, 'id'>): Promise<StewardshipPledge> {
    try {
      const { data, error } = await supabase
        .from('stewardship_pledges')
        .insert([pledge])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error creating pledge:', error);
      throw error;
    }
  },

  // Update pledge
  async updatePledge(id: string, updates: Partial<StewardshipPledge>): Promise<StewardshipPledge> {
    try {
      const { data, error } = await supabase
        .from('stewardship_pledges')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('[v0] Error updating pledge:', error);
      throw error;
    }
  },
};
