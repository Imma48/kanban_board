import { createContext } from "react";
import type { BoardState, Card, CardStatus, Priority } from "../types";

export interface BoardContextType {
  state: BoardState;
  addCard: (
    status: CardStatus,
    title: string,
    description: string,
    priority: Priority,
    dueDate?: string,
  ) => void;
  deleteCard: (status: CardStatus, cardId: string) => void;
  updateCard: (status: CardStatus, card: Card) => void;
  moveCard: (
    sourceStatus: CardStatus,
    destStatus: CardStatus,
    cardId: string,
    destIndex: number,
  ) => void;
  setFilter: (priority?: Priority, searchTerm?: string) => void;
}

const initialState: BoardState = {
  columns: {
    todo: { id: "todo", title: "To Do", cards: [] },
    "in-progress": { id: "in-progress", title: "In Progress", cards: [] },
    done: { id: "done", title: "Done", cards: [] },
  },
  filter: { searchTerm: "" },
};

export const BoardContext = createContext<BoardContextType | null>(null);
export { initialState };
