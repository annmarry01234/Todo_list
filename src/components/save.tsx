import {useEffect,useContext} from "react";
import {TodoContext} from "./TodoContext";
function Save(){
    const context = useContext(TodoContext);
    if(!context) throw new Error("Error")
    const {todo} = context;
    const savetoLs=()=>{
        localStorage.setItem("todo",JSON.stringify(todo));
        console.log("saved");
    }

    useEffect(()=>{
        return() => {
                localStorage.setItem("todo",JSON.stringify(todo));
        console.log("saved to context")};
    },[])
    
    return(
        <button className ="save" onClick={savetoLs}>Save</button>
    );
}
export default Save;