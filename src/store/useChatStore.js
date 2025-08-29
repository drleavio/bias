import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useChatStore = create(
  persist(
    (set) => ({
      inputOutput: [],
      addChat: (chat) =>
        set((state) => ({
          inputOutput: [...state.inputOutput, chat],
        })),
      updateLastChat: (updatedFields) =>
        set((state) => {
          const updated = [...state.inputOutput];
          if (updated.length > 0) {
            const lastIndex = updated.length - 1;
            updated[lastIndex] = {
              ...updated[lastIndex],
              ...updatedFields,
            };
          }
          return { inputOutput: updated };
        }),
      resetChats: () => set({ inputOutput: [] }),
      deleteChat: (id) =>
        set((state) => ({
          inputOutput: state.inputOutput.filter((chat) => chat.id !== id),
        })),
    }),
    {
      name: 'chat-storage',
    }
  )
);

export default useChatStore;

