import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Plus } from "lucide-react";
import { type FormEvent, useState } from "react";

interface AddTodoFormProps {
  onAdd: (text: string) => void;
  isAdding: boolean;
}

export function AddTodoForm({ onAdd, isAdding }: AddTodoFormProps) {
  const [text, setText] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <div className="bg-card rounded-xl shadow-card border border-border p-3">
      <form
        onSubmit={handleSubmit}
        className="flex gap-2"
        data-ocid="todo.add_form"
      >
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          disabled={isAdding}
          maxLength={200}
          data-ocid="todo.input"
          className="flex-1 bg-input border-transparent focus-visible:ring-ring text-foreground placeholder:text-muted-foreground rounded-lg h-10"
        />
        <Button
          type="submit"
          disabled={isAdding || !text.trim()}
          data-ocid="todo.add_button"
          className="h-10 px-5 rounded-lg font-semibold font-display bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth shrink-0"
        >
          {isAdding ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
