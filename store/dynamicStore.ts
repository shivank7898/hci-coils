import { create } from 'zustand';
import { persist, PersistStorage } from 'zustand/middleware';
import { asyncStorage } from './storage';

type DynamicValue = string | number | boolean | null | undefined | Record<string, unknown> | unknown[];

interface DynamicStateMethods {
    mobileMenuOpen: boolean;
    addState: (name: string, value: DynamicValue) => void;
    removeState: (name: string) => void;
    updateState: (name: string, value: DynamicValue) => void;
    getState: (name: string) => DynamicValue;
    resetState: () => void;
}

type DynamicState = DynamicStateMethods & {
    [key: string]: DynamicValue;
};

export const useDynamicStore = create<DynamicState>()(
    persist(
        (set, get) => ({
            mobileMenuOpen: false,

            addState: (name: string, value: DynamicValue) =>
                set((state) => ({ ...state, [name]: value })),

            removeState: (name: string) =>
                set((state) => {
                    const newState = { ...state };
                    delete newState[name];
                    return newState;
                }),

            updateState: (name: string, value: DynamicValue) => {
                const currentValue = get()[name];

                if (Array.isArray(currentValue) && Array.isArray(value)) {
                    return set((state) => ({
                        ...state,
                        [name]: [...currentValue, ...value],
                    }));
                } else if (
                    typeof currentValue === 'object' &&
                    currentValue !== null &&
                    !Array.isArray(currentValue) &&
                    typeof value === 'object' &&
                    value !== null &&
                    !Array.isArray(value)
                ) {
                    return set((state) => ({
                        ...state,
                        [name]: { ...currentValue, ...value },
                    }));
                } else {
                    return set((state) => ({ ...state, [name]: value }));
                }
            },

            resetState: () => {
                const currentState = get();
                const resetState: DynamicState = {
                    addState: currentState.addState,
                    removeState: currentState.removeState,
                    updateState: currentState.updateState,
                    resetState: currentState.resetState,
                    getState: currentState.getState,
                    mobileMenuOpen: false,
                } as DynamicState;
                set(resetState);
            },

            getState: (name: string) => {
                const state = get();
                return state[name];
            },
        } as DynamicState),
        {
            name: 'dynamic-store',
            storage: asyncStorage as unknown as PersistStorage<DynamicState, unknown>,
        }
    )
);