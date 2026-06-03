import { useState, useEffect } from 'react';
import { Transaction } from '../types';
import { transactionService } from '../services/supabaseService';

interface UseTransactionsResult {
  transactions: Transaction[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<Transaction>;
  updateTransaction: (id: string, updates: Partial<Transaction>) => Promise<Transaction>;
  deleteTransaction: (id: string) => Promise<void>;
  getByMember: (memberId: string) => Promise<Transaction[]>;
  getByDateRange: (startDate: string, endDate: string) => Promise<Transaction[]>;
}

export const useTransactions = (): UseTransactionsResult => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await transactionService.getAllTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch transactions'));
      console.error('[v0] useTransactions error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    try {
      const newTransaction = await transactionService.createTransaction(transaction);
      setTransactions([...transactions, newTransaction]);
      return newTransaction;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add transaction');
      setError(error);
      throw error;
    }
  };

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    try {
      const updated = await transactionService.updateTransaction(id, updates);
      setTransactions(transactions.map(t => t.id === id ? updated : t));
      return updated;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update transaction');
      setError(error);
      throw error;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await transactionService.deleteTransaction(id);
      setTransactions(transactions.filter(t => t.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to delete transaction');
      setError(error);
      throw error;
    }
  };

  const getByMember = async (memberId: string) => {
    try {
      return await transactionService.getTransactionsByMember(memberId);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch member transactions');
      setError(error);
      throw error;
    }
  };

  const getByDateRange = async (startDate: string, endDate: string) => {
    try {
      return await transactionService.getTransactionsByDateRange(startDate, endDate);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch transactions by date');
      setError(error);
      throw error;
    }
  };

  return {
    transactions,
    loading,
    error,
    refetch: fetchTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getByMember,
    getByDateRange,
  };
};
