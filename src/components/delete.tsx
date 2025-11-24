import React from "react";
import type {TodoItem} from "./TodoItem"
interface todoProps{
  id:number;
  text:string;
}

interface deleteToddo{
  todo:TodoItem[];
  setTodo:React.Dispatch<React.SetStateAction<TodoItem[]>>;
  deltodo:TodoItem[];
  setDelete:React.Dispatch<React.SetStateAction<TodoItem[]>>;
  

}
function Delete_todo({ todo, setTodo, deltodo, setDelete }: deleteToddo) {

  const recoverTodo = (id : number) => {
    const item = deltodo.find((t) => t.id === id);
    if(!item) return;
    setDelete(deltodo.filter((t) => t.id !== id));
    setTodo([...todo, item]);
  };

  const Per_del = (id:number) => {
   setDelete(deltodo.filter((t) => t.id !== id));
    
  };

  return (
    <div>
      <h2>Deleted Items:</h2>

      {deltodo.length === 0 ? (
        <p>No tasks were deleted</p>
      ) : (
        <ul>
          {deltodo.map((t) => (
            <li key={t.id}>
              {t.text}
              <button className="rec" onClick={() => recoverTodo(t.id)}>
                Recover
              </button>
              <button className="per" onClick={() => Per_del(t.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Delete_todo;
