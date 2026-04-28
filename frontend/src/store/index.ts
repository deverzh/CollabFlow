import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User, BoardState, Board, List, Card } from '../types';
import { api } from '../services/api';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchCurrentUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await api.post('/auth/login', { email, password });
          const { user, token } = response.data;
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({ isLoading: false });
          throw new Error(error.response?.data?.message || '登录失败');
        }
      },

      register: async (username: string, email: string, password: string) => {
        set({ isLoading: true });
        try {
          await api.post('/auth/register', { username, email, password });
          set({ isLoading: false });
        } catch (error: any) {
          set({ isLoading: false });
          throw new Error(error.response?.data?.message || '注册失败');
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      fetchCurrentUser: async () => {
        const { token } = get();
        if (!token) return;

        set({ isLoading: true });
        try {
          const response = await api.get('/auth/me');
          set({
            user: response.data,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },
    }),
    {
      name: 'collabflow-auth-storage',
      partialize: (state) => ({ token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);

interface BoardStore extends BoardState {
  setBoard: (board: Board) => void;
  setLists: (lists: List[]) => void;
  setCards: (cards: Card[]) => void;
  addList: (list: List) => void;
  updateList: (list: List) => void;
  addCard: (card: Card) => void;
  updateCard: (card: Card) => void;
  moveCard: (cardId: string, fromListId: string, toListId: string, newOrder: number) => void;
  setError: (error: string | null) => void;
  setLoading: (loading: boolean) => void;
  clearBoard: () => void;
}

export const useBoardStore = create<BoardStore>((set, get) => ({
  board: null,
  lists: [],
  cards: [],
  isLoading: false,
  error: null,

  setBoard: (board) => set({ board }),

  setLists: (lists) => set({ lists }),

  setCards: (cards) => set({ cards }),

  addList: (list) => set((state) => ({
    lists: [...state.lists, list],
  })),

  updateList: (list) => set((state) => ({
    lists: state.lists.map((l) => (l.id === list.id ? list : l)),
  })),

  addCard: (card) => set((state) => ({
    cards: [...state.cards, card],
    lists: state.lists.map((l) =>
      l.id === card.listId ? { ...l, cardIds: [...l.cardIds, card.id] } : l
    ),
  })),

  updateCard: (card) => set((state) => ({
    cards: state.cards.map((c) => (c.id === card.id ? card : c)),
  })),

  moveCard: (cardId, fromListId, toListId, newOrder) =>
    set((state) => {
      const card = state.cards.find((c) => c.id === cardId);
      if (!card) return state;

      const updatedCard = { ...card, listId: toListId, order: newOrder };
      const updatedCards = state.cards.map((c) => (c.id === cardId ? updatedCard : c));

      const updatedLists = state.lists.map((l) => {
        if (l.id === fromListId) {
          return { ...l, cardIds: l.cardIds.filter((id) => id !== cardId) };
        }
        if (l.id === toListId) {
          const newCardIds = [...l.cardIds.filter((id) => id !== cardId)];
          newCardIds.splice(newOrder, 0, cardId);
          return { ...l, cardIds: newCardIds };
        }
        return l;
      });

      return { cards: updatedCards, lists: updatedLists };
    }),

  setError: (error) => set({ error }),

  setLoading: (loading) => set({ isLoading: loading }),

  clearBoard: () =>
    set({
      board: null,
      lists: [],
      cards: [],
      isLoading: false,
      error: null,
    }),
}));
