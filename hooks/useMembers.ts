import { useState, useEffect } from 'react';
import { Member } from '../types';
import { memberService } from '../services/supabaseService';

interface UseMembersResult {
  members: Member[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  addMember: (member: Omit<Member, 'id'>) => Promise<Member>;
  updateMember: (id: string, updates: Partial<Member>) => Promise<Member>;
  deleteMember: (id: string) => Promise<void>;
  searchMembers: (query: string) => Promise<Member[]>;
}

export const useMembers = (): UseMembersResult => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchMembers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await memberService.getAllMembers();
      setMembers(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch members'));
      console.error('[v0] useMembers error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const addMember = async (member: Omit<Member, 'id'>) => {
    try {
      const newMember = await memberService.createMember(member);
      setMembers([newMember, ...members]);
      return newMember;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add member');
      setError(error);
      throw error;
    }
  };

  const updateMember = async (id: string, updates: Partial<Member>) => {
    try {
      const updated = await memberService.updateMember(id, updates);
      setMembers(members.map(m => m.id === id ? updated : m));
      return updated;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update member');
      setError(error);
      throw error;
    }
  };

  const deleteMember = async (id: string) => {
    try {
      await memberService.deleteMember(id);
      setMembers(members.filter(m => m.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete member');
      setError(error);
      throw error;
    }
  };

  const searchMembers = async (query: string) => {
    try {
      return await memberService.searchMembers(query);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Search failed');
      setError(error);
      throw error;
    }
  };

  return {
    members,
    loading,
    error,
    refetch: fetchMembers,
    addMember,
    updateMember,
    deleteMember,
    searchMembers,
  };
};
