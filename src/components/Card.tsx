import React, { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import type { Card as CardType, CardStatus } from "../types";
import { useBoard } from "../hooks/useBoard";
import { format } from "date-fns";
import "./Card.css";

interface CardProps {
  card: CardType;
  index: number;
  status: CardStatus;
}

export const Card: React.FC<CardProps> = ({ card, index, status }) => {
  const { deleteCard, updateCard } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(card.title);
  const [editedDescription, setEditedDescription] = useState(card.description);
  const [editedPriority, setEditedPriority] = useState(card.priority);
  const [editedDueDate, setEditedDueDate] = useState(
    card.dueDate ? card.dueDate.split("T")[0] : "",
  );

  const handleUpdate = () => {
    const updatedCard: CardType = {
      ...card,
      title: editedTitle,
      description: editedDescription,
      priority: editedPriority,
      dueDate: editedDueDate
        ? new Date(editedDueDate).toISOString()
        : undefined,
      updatedAt: new Date().toISOString(),
    };
    updateCard(status, updatedCard);
    setIsEditing(false);
  };

  const priorityColor: Record<string, string> = {
    low: "#90EE90",
    medium: "#FFD700",
    high: "#FF6B6B",
  };

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`card ${snapshot.isDragging ? "dragging" : ""}`}
          style={{
            backgroundColor: snapshot.isDragging ? "#f5f5f5" : "white",
            ...provided.draggableProps.style,
          }}
        >
          {isEditing ? (
            <div className="card-edit">
              <input
                autoFocus
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                placeholder="Card title"
              />
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                placeholder="Card description"
              />
              <select
                value={editedPriority}
                onChange={(e) =>
                  setEditedPriority(e.target.value as CardType["priority"])
                }
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <input
                type="date"
                value={editedDueDate}
                onChange={(e) => setEditedDueDate(e.target.value)}
              />
              <div className="card-edit-actions">
                <button onClick={handleUpdate}>Save</button>
                <button onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="card-header">
                <h4>{card.title}</h4>
                <span
                  className="priority-badge"
                  style={{ backgroundColor: priorityColor[card.priority] }}
                >
                  {card.priority}
                </span>
              </div>
              <p className="card-description">{card.description}</p>
              {card.dueDate && (
                <p className="card-due-date">
                  Due: {format(new Date(card.dueDate), "MMM dd, yyyy")}
                </p>
              )}
              <div className="card-actions">
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button onClick={() => deleteCard(status, card.id)}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Draggable>
  );
};
