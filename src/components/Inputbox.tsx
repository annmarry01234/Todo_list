import {useContext, type SetStateAction} from "react";
import {TodoContext} from "./TodoContext";
function Inputbox(){
    const context = useContext(TodoContext);
if(!context) {
throw new Error ("error");
}
const{input,setInput} = context;
return(
<div className = "lhs">
    <input className = "input" value = {input} placeholder="Add ur task..." onChange={(e=>setInput(e.target.value))}/>
</div>
);
}

export default Inputbox;