export type Priority = "low" | "medium" | "high";
export type CardStatus = "todo" | "in-progress" | "done";

export interface Card {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: CardStatus;
  title: string;
  cards: Card[];
}

export interface BoardState {
  columns: Record<CardStatus, Column>;
  filter: FilterState;
}

export interface FilterState {
  priority?: Priority;
  searchTerm: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  timestamp: string;
  details: Record<string, unknown>;
}
