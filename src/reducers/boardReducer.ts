import { v4 as uuidv4 } from "uuid";
import type { BoardState, Card, CardStatus, Priority } from "../types";

type Action =
  | {
      type: "ADD_CARD";
      payload: {
        status: CardStatus;
        title: string;
        description: string;
        priority: Priority;
        dueDate?: string;
      };
    }
  | { type: "DELETE_CARD"; payload: { status: CardStatus; cardId: string } }
  | { type: "UPDATE_CARD"; payload: { status: CardStatus; card: Card } }
  | {
      type: "MOVE_CARD";
      payload: {
        sourceStatus: CardStatus;
        destStatus: CardStatus;
        cardId: string;
        destIndex: number;
      };
    }
  | { type: "SET_FILTER"; payload: { priority?: Priority; searchTerm: string } }
  | { type: "HYDRATE"; payload: BoardState }; // Add this for loading from localStorage

const initialState: BoardState = {
  columns: {
    todo: { id: "todo", title: "To Do", cards: [] },
    "in-progress": { id: "in-progress", title: "In Progress", cards: [] },
    done: { id: "done", title: "Done", cards: [] },
  },
  filter: { searchTerm: "" },
};

export const boardReducer = (
  state: BoardState = initialState,
  action: Action,
): BoardState => {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;

    case "ADD_CARD": {
      const { status, title, description, priority, dueDate } = action.payload;
      const newCard: Card = {
        id: uuidv4(),
        title,
        description,
        priority,
        dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return {
        ...state,
        columns: {
          ...state.columns,
          [status]: {
            ...state.columns[status],
            cards: [...state.columns[status].cards, newCard],
          },
        },
      };
    }

    case "DELETE_CARD": {
      const { status, cardId } = action.payload;
      return {
        ...state,
        columns: {
          ...state.columns,
          [status]: {
            ...state.columns[status],
            cards: state.columns[status].cards.filter(
              (card) => card.id !== cardId,
            ),
          },
        },
      };
    }

    case "UPDATE_CARD": {
      const { status, card } = action.payload;
      return {
        ...state,
        columns: {
          ...state.columns,
          [status]: {
            ...state.columns[status],
            cards: state.columns[status].cards.map((c) =>
              c.id === card.id ? card : c,
            ),
          },
        },
      };
    }

    case "MOVE_CARD": {
      const { sourceStatus, destStatus, cardId, destIndex } = action.payload;
      const sourceCards = state.columns[sourceStatus].cards;
      const card = sourceCards.find((c) => c.id === cardId);

      if (!card) return state;

      const newSourceCards = sourceCards.filter((c) => c.id !== cardId);
      const newDestCards = [...state.columns[destStatus].cards];
      newDestCards.splice(destIndex, 0, card);

      return {
        ...state,
        columns: {
          ...state.columns,
          [sourceStatus]: {
            ...state.columns[sourceStatus],
            cards: newSourceCards,
          },
          [destStatus]: { ...state.columns[destStatus], cards: newDestCards },
        },
      };
    }

    case "SET_FILTER": {
      return {
        ...state,
        filter: action.payload,
      };
    }

    default:
      return state;
  }
};
