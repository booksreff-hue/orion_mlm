import { create } from 'zustand';

interface UIStore {
  sidebarOpen: boolean;
  activeTab: string;
  isMobile: boolean;
  selectedNodeId: string | null;
  modalOpen: string | null;
  toasts: Array<{ id: string; message: string; type: 'success' | 'error' | 'warning' | 'info' }>;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
  setIsMobile: (isMobile: boolean) => void;
  setSelectedNodeId: (id: string | null) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  addToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  activeTab: 'dashboard',
  isMobile: false,
  selectedNodeId: null,
  modalOpen: null,
  toasts: [],

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  setActiveTab: (tab: string) => set({ activeTab: tab }),
  setIsMobile: (isMobile: boolean) => set({ isMobile }),
  setSelectedNodeId: (id: string | null) => set({ selectedNodeId: id }),
  openModal: (modalId: string) => set({ modalOpen: modalId }),
  closeModal: () => set({ modalOpen: null }),
  addToast: (message, type) =>
    set((state) => ({
      toasts: [...state.toasts, { id: Date.now().toString(), message, type }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));