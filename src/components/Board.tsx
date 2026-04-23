import React from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";
import { useBoard } from "../hooks/useBoard";
import { Column } from "./Column";
import "./Board.css";
import type { CardStatus, Priority } from "../types";

export const Board: React.FC = () => {
  const { state, moveCard, setFilter } = useBoard();

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    moveCard(
      source.droppableId as CardStatus,
      destination.droppableId as CardStatus,
      draggableId,
      destination.index,
    );
  };

  return (
    <div className="board-container">
      <div className="board-header">
        <h1>Kanban Task Manager</h1>
        <div className="filters">
          <input
            type="text"
            placeholder="Search cards..."
            value={state.filter.searchTerm}
            onChange={(e) => setFilter(state.filter.priority, e.target.value)}
          />
          <select
            value={state.filter.priority || ""}
            onChange={(e) =>
              setFilter(
                e.target.value ? (e.target.value as Priority) : undefined,
                state.filter.searchTerm,
              )
            }
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board">
          {Object.values(state.columns).map((column) => (
            <Column key={column.id} column={column} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};
