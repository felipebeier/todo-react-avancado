import {useMemo} from "react";
import {useTodos} from "../context/TodoContext.jsx";
import {TodoItem} from "./TodoItem.jsx";

export function TodoList(){
    const {todos, filter, toggleTodo, removeTodo}=useTodos();
    const filteredTodos = useMemo(()=>{
        switch (filter){
            case "completed":
                return todos.filter((todo)=>todo.completed);
            case "pending":
                return todos.filter((todo)=>!todo.completed);
                case "all":
                default:
                    return todos;
        }
    },[todos, filter]);
    if(filteredTodos.length ===0){
        return<p>Nenhuma tarefa encontrada para este filtro</p>;
    }
    return(
        <ul>
            {filteredTodos.map((todo)=>(
                <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onRemove={removeTodo}
                />
            ))}
        </ul>
    );
}