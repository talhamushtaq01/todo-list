import { ClipboardList } from "lucide-react";

export function TodoEmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 text-center animate-fade-in"
      data-ocid="todo.empty_state"
    >
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <ClipboardList
          className="w-8 h-8 text-muted-foreground"
          strokeWidth={1.5}
        />
      </div>
      <p className="text-base font-semibold font-display text-muted-foreground">
        No tasks yet.
      </p>
      <p className="text-sm text-muted-foreground/70 mt-1">
        Add one to get started.
      </p>
    </div>
  );
}
