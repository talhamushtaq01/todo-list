import { AddTodoForm } from "@/components/AddTodoForm";
import { TodoEmptyState } from "@/components/TodoEmptyState";
import { TodoItem } from "@/components/TodoItem";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddTodo,
  useDeleteTodo,
  useGetTodos,
  useToggleTodo,
} from "@/hooks/useQueries";
import { CheckSquare } from "lucide-react";
import { toast } from "sonner";

function TodoSkeleton() {
  return (
    <div className="flex flex-col gap-2.5" data-ocid="todo.loading_state">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-14 w-full rounded-xl" />
      ))}
    </div>
  );
}

export default function TodoPage() {
  const { data: todos = [], isLoading, isError } = useGetTodos();
  const addMutation = useAddTodo();
  const toggleMutation = useToggleTodo();
  const deleteMutation = useDeleteTodo();

  async function handleAdd(text: string) {
    try {
      await addMutation.mutateAsync(text);
    } catch {
      toast.error("Failed to add task. Please try again.");
    }
  }

  async function handleToggle(id: bigint) {
    try {
      await toggleMutation.mutateAsync(id);
    } catch {
      toast.error("Failed to update task.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Task deleted.");
    } catch {
      toast.error("Failed to delete task.");
    }
  }

  const pendingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header
        className="bg-card border-b border-border shadow-subtle sticky top-0 z-10"
        data-ocid="header"
      >
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <CheckSquare className="w-5 h-5 text-primary" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-foreground leading-none">
              Tasks
            </h1>
            {todos.length > 0 && (
              <p className="text-xs text-muted-foreground mt-0.5 font-body">
                {pendingCount > 0
                  ? `${pendingCount} remaining`
                  : `All ${completedCount} done 🎉`}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-5 flex flex-col gap-4">
        {/* Add form */}
        <AddTodoForm onAdd={handleAdd} isAdding={addMutation.isPending} />

        {/* Stats row */}
        {todos.length > 0 && (
          <div className="flex gap-2 animate-fade-in" data-ocid="todo.stats">
            <div className="flex-1 bg-card border border-border rounded-xl px-3 py-2 text-center shadow-subtle">
              <p className="text-lg font-bold font-display text-foreground">
                {todos.length}
              </p>
              <p className="text-xs text-muted-foreground font-body">Total</p>
            </div>
            <div className="flex-1 bg-card border border-border rounded-xl px-3 py-2 text-center shadow-subtle">
              <p className="text-lg font-bold font-display text-primary">
                {pendingCount}
              </p>
              <p className="text-xs text-muted-foreground font-body">Pending</p>
            </div>
            <div className="flex-1 bg-card border border-border rounded-xl px-3 py-2 text-center shadow-subtle">
              <p className="text-lg font-bold font-display text-foreground">
                {completedCount}
              </p>
              <p className="text-xs text-muted-foreground font-body">Done</p>
            </div>
          </div>
        )}

        {/* Todo list */}
        <section data-ocid="todo.list">
          {isLoading ? (
            <TodoSkeleton />
          ) : isError ? (
            <div
              className="flex flex-col items-center justify-center py-10 text-center bg-destructive/5 border border-destructive/20 rounded-xl"
              data-ocid="todo.error_state"
            >
              <p className="text-sm font-semibold text-destructive">
                Failed to load tasks
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Please refresh the page.
              </p>
            </div>
          ) : todos.length === 0 ? (
            <TodoEmptyState />
          ) : (
            <div className="flex flex-col gap-2.5">
              {todos.map((todo, index) => (
                <TodoItem
                  key={todo.id.toString()}
                  todo={todo}
                  index={index}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  isToggling={
                    toggleMutation.isPending &&
                    toggleMutation.variables === todo.id
                  }
                  isDeleting={
                    deleteMutation.isPending &&
                    deleteMutation.variables === todo.id
                  }
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer
        className="bg-muted/40 border-t border-border py-4 text-center"
        data-ocid="footer"
      >
        <p className="text-xs text-muted-foreground font-body">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline transition-colors duration-200"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
