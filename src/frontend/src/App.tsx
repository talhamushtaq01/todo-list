import { Toaster } from "@/components/ui/sonner";
import TodoPage from "@/pages/TodoPage";

export default function App() {
  return (
    <>
      <TodoPage />
      <Toaster position="bottom-center" richColors />
    </>
  );
}
