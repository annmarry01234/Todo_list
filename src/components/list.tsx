import { useContext } from "react";
import {TodoContext} from "./TodoContext";
import type { TodoItem } from "./TodoItem.ts";
interface ListProps{
    deleteTodo :(id:number) =>void;
    edit : (id:number)=>void;
    clone:(id:number) =>void;
    toggleDone : (id:number) =>void;
    saveedit : (id:number, value :string) =>void;
}

function List({ deleteTodo, edit, clone, toggleDone, saveedit }:ListProps)
{   
    const context  = useContext(TodoContext);
    if(!context) throw new Error("Error")
    const {todo} = context;
     return(<div className = "w-full max-w-xl bg-gray-800 p-4 rounded-lg shadow-lg">
    <ul>

        {todo.map((t:TodoItem)=>(
            <li className = "flex items-center justify-between bg-gray-700 p-3 rounded mb-2" key = {t.id}>
               <div className = "buttons">
                 <button onClick={()=>deleteTodo(t.id)}>Delete</button>
                 <button className = "edit" onClick = {() => edit(t.id)}>Edit</button>
                 <button className = "clone" onClick = {() => clone(t.id)}>Clone</button>
                 </div>
                <input type = "checkbox" checked ={t.done} onChange={()=>toggleDone(t.id)}/>       
                {t.editing===true? (<input defaultValue={t.text} onBlur = {(e) =>saveedit(t.id,e.target.value)} onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    saveedit(t.id,e.currentTarget.value);
                }
            }}/>) : (<span   style ={{textDecoration:t.done?"line-through":"none"}}>
                {t.text}
            </span>)
         }
            </li>

        ))}
    </ul>
</div>)
}
export default List;