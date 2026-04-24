import type { Todo } from "@/hooks/useQueries";
import { Trash2 } from "lucide-react";

interface TodoItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: bigint) => void;
  onDelete: (id: bigint) => void;
  isToggling: boolean;
  isDeleting: boolean;
}

export function TodoItem({
  todo,
  index,
  onToggle,
  onDelete,
  isToggling,
  isDeleting,
}: TodoItemProps) {
  return (
    <div
      className="group flex items-center gap-3 px-4 py-3.5 bg-card rounded-xl shadow-card border border-border todo-item-enter transition-smooth hover:shadow-md"
      style={{ animationDelay: `${index * 0.05}s` }}
      data-ocid={`todo.item.${index + 1}`}
    >
      {/* Custom checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        disabled={isToggling}
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        data-ocid={`todo.checkbox.${index + 1}`}
        className={`
          flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center
          transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
          ${
            todo.completed
              ? "bg-primary border-primary"
              : "bg-transparent border-border hover:border-primary/60"
          }
          ${isToggling ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        `}
      >
        {todo.completed && (
          <svg
            aria-hidden="true"
            className="w-3.5 h-3.5 text-primary-foreground"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 24 24"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {/* Task text */}
      <span
        className={`
          flex-1 min-w-0 text-sm font-body break-words
          transition-smooth
          ${
            todo.completed
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }
        `}
      >
        {todo.text}
      </span>

      {/* Delete button */}
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        disabled={isDeleting}
        aria-label="Delete task"
        data-ocid={`todo.delete_button.${index + 1}`}
        className={`
          flex-shrink-0 p-1.5 rounded-lg text-muted-foreground
          sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100
          hover:text-destructive hover:bg-destructive/10
          transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
          ${isDeleting ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        `}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
