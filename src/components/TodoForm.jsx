import { useState } from "react";
import {useTodos} from "../context/TodoContext";
export function TodoForm(){
    const [text, setText] = useState("");
    const {addTodo} = useTodos();

    function handleSubmit(event){
        event.preventDefault();
        if(!text.trim()) return;
        addTodo(text);
        setText("");
    }
    return(
        <form onSubmit={handleSubmit}>
            <lavel htmeFor="todo-input">Nova tarefa</lavel>
            <input
                id="todo-input"
                type="text"
                placeholder="Digite uma tarefa..."
                value={text}
                onChange={(event) =>setText(event.target.value)}
            />
            <button type="submit">Adicionar</button>
        </form>
    )
}