import List "mo:core/List";
import Types "../types/todos";

module {
  public type Todo = Types.Todo;

  public func add(todos : List.List<Todo>, nextId : Nat, text : Text) : Todo {
    let todo : Todo = { id = nextId; text; completed = false };
    todos.add(todo);
    todo;
  };

  public func getAll(todos : List.List<Todo>) : [Todo] {
    todos.toArray();
  };

  public func toggle(todos : List.List<Todo>, id : Nat) : Bool {
    var found = false;
    todos.mapInPlace(
      func(todo) {
        if (todo.id == id) {
          found := true;
          { todo with completed = not todo.completed };
        } else {
          todo;
        };
      }
    );
    found;
  };

  public func delete(todos : List.List<Todo>, id : Nat) : Bool {
    let before = todos.size();
    let filtered = todos.filter(func(todo) { todo.id != id });
    todos.clear();
    todos.append(filtered);
    todos.size() < before;
  };
};
