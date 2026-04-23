import type { BoardState } from "../types";

const STORAGE_KEY = "kanban-board-state";

export const saveBoard = (state: BoardState) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Failed to board state:", error);
  }
};

export const loadBoard = (): BoardState | null => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized === null) {
      return null;
    }
    return JSON.parse(serialized) as BoardState;
  } catch (error) {
    console.error("Failed to load board state:", error);
    return null;
  }
};

export const clearBoard = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear board state:", error);
  }
};

export const isStorageAvailable = (): boolean => {
  try {
    const test = "_localStorage_test_";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};
