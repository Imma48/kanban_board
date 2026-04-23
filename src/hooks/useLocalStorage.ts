import { useEffect, useState, useCallback } from "react";
import type { BoardState } from "../types";
import {
  saveBoard,
  loadBoard,
  isStorageAvailable,
} from "../utils/localStorage";

interface UseLocalStorageReturn {
  hasLoaded: boolean;
  loadedState: BoardState | null;
  saveState: (state: BoardState) => void;
  clearState: () => void;
}

export const useLocalStorage = (): UseLocalStorageReturn => {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadedState, setLoadedState] = useState<BoardState | null>(null);
  const [isAvailable] = useState(() => isStorageAvailable()); // Initialize once, never changes

  useEffect(() => {
    if (isAvailable) {
      const state = loadBoard();
      setLoadedState(state);
    }
    setHasLoaded(true);
  }, [isAvailable]);

  const saveState = useCallback(
    (state: BoardState) => {
      if (isAvailable) {
        saveBoard(state);
      }
    },
    [isAvailable],
  );

  const clearState = useCallback(() => {
    if (isAvailable) {
      setLoadedState(null);
    }
  }, [isAvailable]);

  return {
    hasLoaded,
    loadedState,
    saveState,
    clearState,
  };
};
