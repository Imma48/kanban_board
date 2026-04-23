import React, { useReducer, useCallback, useEffect, useRef } from "react";
import { boardReducer } from "../reducers/boardReducer";
import { BoardContext, initialState } from "./BoardContext";
import type { BoardContextType } from "./BoardContext";
import type { Card, CardStatus, Priority } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const BoardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { hasLoaded, loadedState, saveState } = useLocalStorage();
  const [state, dispatch] = useReducer(boardReducer, initialState);
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (hasLoaded && !hasHydrated.current) {
      hasHydrated.current = true;
      if (loadedState) {
        dispatch({ type: "HYDRATE", payload: loadedState });
      }
    }
  }, [hasLoaded, loadedState]);

  useEffect(() => {
    if (hasLoaded && hasHydrated.current) {
      saveState(state);
    }
  }, [state, hasLoaded, saveState]);

  const addCard = useCallback(
    (
      status: CardStatus,
      title: string,
      description: string,
      priority: Priority,
      dueDate?: string,
    ) => {
      dispatch({
        type: "ADD_CARD",
        payload: { status, title, description, priority, dueDate },
      });
    },
    [],
  );

  const deleteCard = useCallback((status: CardStatus, cardId: string) => {
    dispatch({ type: "DELETE_CARD", payload: { status, cardId } });
  }, []);

  const updateCard = useCallback((status: CardStatus, card: Card) => {
    dispatch({ type: "UPDATE_CARD", payload: { status, card } });
  }, []);

  const moveCard = useCallback(
    (
      sourceStatus: CardStatus,
      destStatus: CardStatus,
      cardId: string,
      destIndex: number,
    ) => {
      dispatch({
        type: "MOVE_CARD",
        payload: { sourceStatus, destStatus, cardId, destIndex },
      });
    },
    [],
  );

  const setFilter = useCallback(
    (priority?: Priority, searchTerm: string = "") => {
      dispatch({ type: "SET_FILTER", payload: { priority, searchTerm } });
    },
    [],
  );

  const value: BoardContextType = {
    state,
    addCard,
    deleteCard,
    updateCard,
    moveCard,
    setFilter,
  };

  if (!hasLoaded) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        Loading board...
      </div>
    );
  }

  return (
    <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
  );
};
