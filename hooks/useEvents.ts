import { useState, useEffect } from 'react';
import { ChurchEvent } from '../types';
import { eventService } from '../services/supabaseService';

interface UseEventsResult {
  events: ChurchEvent[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  addEvent: (event: Omit<ChurchEvent, 'id'>) => Promise<ChurchEvent>;
  updateEvent: (id: string, updates: Partial<ChurchEvent>) => Promise<ChurchEvent>;
  deleteEvent: (id: string) => Promise<void>;
  getEventById: (id: string) => Promise<ChurchEvent | null>;
  getUpcomingEvents: (limit?: number) => Promise<ChurchEvent[]>;
  addEventAttendance: (eventId: string, memberId: string) => Promise<void>;
  removeEventAttendance: (eventId: string, memberId: string) => Promise<void>;
}

export const useEvents = (): UseEventsResult => {
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await eventService.getAllEvents();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch events'));
      console.error('[v0] useEvents error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const addEvent = async (event: Omit<ChurchEvent, 'id'>) => {
    try {
      const newEvent = await eventService.createEvent(event);
      setEvents([...events, newEvent]);
      return newEvent;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add event');
      setError(error);
      throw error;
    }
  };

  const updateEvent = async (id: string, updates: Partial<ChurchEvent>) => {
    try {
      const updated = await eventService.updateEvent(id, updates);
      setEvents(events.map(e => e.id === id ? updated : e));
      return updated;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update event');
      setError(error);
      throw error;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await eventService.deleteEvent(id);
      setEvents(events.filter(e => e.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete event');
      setError(error);
      throw error;
    }
  };

  const getEventById = async (id: string) => {
    try {
      return await eventService.getEventById(id);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch event');
      setError(error);
      throw error;
    }
  };

  const getUpcomingEvents = async (limit = 10) => {
    try {
      return await eventService.getUpcomingEvents(limit);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch upcoming events');
      setError(error);
      throw error;
    }
  };

  const addEventAttendance = async (eventId: string, memberId: string) => {
    try {
      await eventService.addEventAttendance(eventId, memberId);
      const updated = await eventService.getEventById(eventId);
      if (updated) {
        setEvents(events.map(e => e.id === eventId ? updated : e));
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add attendance');
      setError(error);
      throw error;
    }
  };

  const removeEventAttendance = async (eventId: string, memberId: string) => {
    try {
      await eventService.removeEventAttendance(eventId, memberId);
      const updated = await eventService.getEventById(eventId);
      if (updated) {
        setEvents(events.map(e => e.id === eventId ? updated : e));
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to remove attendance');
      setError(error);
      throw error;
    }
  };

  return {
    events,
    loading,
    error,
    refetch: fetchEvents,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    getUpcomingEvents,
    addEventAttendance,
    removeEventAttendance,
  };
};
