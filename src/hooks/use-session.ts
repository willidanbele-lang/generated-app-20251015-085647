import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
interface SessionState {
  sessionId: string;
}
export const useSessionStore = create<SessionState>()(
  persist(
    () => ({
      sessionId: uuidv4(),
    }),
    {
      name: 'electrotrove-session',
      storage: createJSONStorage(() => localStorage),
    }
  )
);