import { useContext } from "react";
import {TodoContext} from "./TodoContext";
function Sort(){
const context = useContext(TodoContext);
if(!context) throw new Error("Errior");
const{todo,setTodo} = context;
const sortera = () =>{
const sortedasc = [...todo].sort((a,b)=>a.created_at-b.created_at);
setTodo(sortedasc);
}
const sortedd = ()=>{
const sorteddesc = [...todo].sort((a,b)=>b.created_at-a.created_at);
setTodo(sorteddesc);
}
return(
    <>
    <button className = "asc" onClick={sortera}>Ascending</button>
    <button className = "desc" onClick={sortedd}>descending</button>
</>
)
}


export default Sort;