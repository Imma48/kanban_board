import React, { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import type { Column as ColumnType, CardStatus, Priority } from "../types";
import { Card } from "./Card";
import "./Column.css";
import { useBoard } from "../hooks/useBoard";

interface ColumnProps {
  column: ColumnType;
}

export const Column: React.FC<ColumnProps> = ({ column }) => {
  const { addCard, state } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");

  const handleAddCard = () => {
    if (title.trim()) {
      addCard(
        column.id as CardStatus,
        title,
        description,
        priority,
        dueDate || undefined,
      );
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
      setIsAdding(false);
    }
  };

  const filteredCards = column.cards.filter((card) => {
    const matchesPriority =
      !state.filter.priority || card.priority === state.filter.priority;
    const matchesSearch =
      !state.filter.searchTerm ||
      card.title
        .toLowerCase()
        .includes(state.filter.searchTerm.toLowerCase()) ||
      card.description
        .toLowerCase()
        .includes(state.filter.searchTerm.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  return (
    <div className="column">
      <h2>{column.title}</h2>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`cards-container ${snapshot.isDraggingOver ? "drag-over" : ""}`}
          >
            {filteredCards.length === 0 ? (
              <div className="empty-state">
                <p>No tasks yet. Add your first card.</p>
              </div>
            ) : (
              filteredCards.map((card, index) => (
                <Card
                  key={card.id}
                  card={card}
                  index={index}
                  status={column.id as CardStatus}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {isAdding ? (
        <div className="add-card-form">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Card title"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Card description"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <div className="form-actions">
            <button onClick={handleAddCard}>Add Card</button>
            <button onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="add-card-btn" onClick={() => setIsAdding(true)}>
          + Add Card
        </button>
      )}
    </div>
  );
};
