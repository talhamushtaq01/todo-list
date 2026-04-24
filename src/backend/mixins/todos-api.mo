import List "mo:core/List";
import TodoLib "../lib/todos";
import Types "../types/todos";

mixin (todos : List.List<Types.Todo>, nextId : { var value : Nat }) {
  public func addTodo(text : Text) : async Nat {
    let id = nextId.value;
    nextId.value += 1;
    ignore TodoLib.add(todos, id, text);
    id;
  };

  public query func getTodos() : async [Types.Todo] {
    TodoLib.getAll(todos);
  };

  public func toggleTodo(id : Nat) : async Bool {
    TodoLib.toggle(todos, id);
  };

  public func deleteTodo(id : Nat) : async Bool {
    TodoLib.delete(todos, id);
  };
};
