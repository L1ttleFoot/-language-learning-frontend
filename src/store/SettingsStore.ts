import {create} from 'zustand';
import {persist} from 'zustand/middleware';

type Store = {vowels: boolean; setVowels: () => void};

export const useSettings = create<Store>()(
	persist((set) => ({vowels: false, setVowels: () => set((state) => ({vowels: !state.vowels}))}), {
		name: 'settings-storage',
	}),
);
