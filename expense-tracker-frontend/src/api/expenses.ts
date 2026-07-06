export interface Expense {
  id?: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  note?: string;
}

const API_BASE_URL = 'http://localhost:8080/api/expenses';

export const expenseApi = {
  async getAll(): Promise<Expense[]> {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) throw new Error('Failed to fetch expenses');
    return response.json();
  },

  async getById(id: string): Promise<Expense> {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch expense');
    return response.json();
  },

  async create(expense: Omit<Expense, 'id'>): Promise<Expense> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(expense),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create expense');
    }
    return response.json();
  },

  async update(id: string, expense: Omit<Expense, 'id'>): Promise<Expense> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(expense),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update expense');
    }
    return response.json();
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete expense');
  },

  async getByCategory(category: string): Promise<Expense[]> {
    const response = await fetch(`${API_BASE_URL}/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch expenses by category');
    return response.json();
  },
};
