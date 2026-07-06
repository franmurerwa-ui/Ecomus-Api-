import { create } from 'zustand';

let toastId = 0;

const useToastStore = create((set, get) => ({
  toasts: [],

  add: (message, type = 'info', duration = 3500) => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => get().remove(id), duration);
    return id;
  },

  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  success: (msg, duration) => get().add(msg, 'success', duration),
  error:   (msg, duration) => get().add(msg, 'error', duration),
  info:    (msg, duration) => get().add(msg, 'info', duration),
}));

export default useToastStore;
