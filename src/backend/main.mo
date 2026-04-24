import List "mo:core/List";
import Types "types/todos";
import TodosMixin "mixins/todos-api";

actor {
  let todos = List.empty<Types.Todo>();
  var nextId = { var value : Nat = 0 };

  include TodosMixin(todos, nextId);
};
