import React,{useState,useEffect,useContext} from "react";
import "./App.css";
import Header from "./Header";
import Inputbox from "./components/Inputbox";
import List from "./components/list";
import Add from "./components/Addbutton";
import Sort from "./components/sorting";
import {TodoContext} from "./components/TodoContext";
import Save from "./components/save";
import Delete_todo from "./components/delete";
import type {TodoItem} from "./components/TodoItem";

function App() {
   const context = useContext(TodoContext)
   if(!context) throw new Error("Error")
   const {todo,setTodo,input,setInput} =context;
   const [deltodo, setDelete] = useState<TodoItem[]>([]);
   const [showDeleted,setShowDeleted] = useState(false);
const addtodo =()=>{
   const newtodo = {id:Date.now(),
   text:input,
   done:false,
   editing : false,
   created_at : Date.now()
}
const newlist = [...todo,newtodo]
setTodo(newlist);
setInput("");
}
const deleteTodo=(id:number)=>{
       const item = todo.find((t)=>t.id===id);
       if(!item) return;
       if(window.confirm("do u want to delete it?")){
           setTodo(todo.filter((t)=>t.id!==id));
           setDelete([...deltodo,item]);
       }
   };
const toggleDone =(id:number) =>
 {
    setTodo(  todo.map(t=>
        t.id === id ? {...t,done:!t.done}:t
    ))
 };


 const edit = (id:number) =>{
    setTodo(todo.map(t=> t.id === id? {...t,editing:true}:t))
 }

 const saveedit = (id:number,newText:string) =>{
    setTodo(
        todo.map(t=>t.id === id?{...t,text:newText,editing:false}:t)
    )
 }

 const clone =(id : number)=>{
   const clone1 = todo.find(t=>t.id === id)
     if (!clone1) return;
const clone2 = {
        ...clone1,
        id:Date.now()
                }
    setTodo([...todo,clone2]);
 }

 return(
<>
<div className = " pl-20 justify-start min-h-screen bg-gray-900 text-white flex flex-col items-center p-6 gap-6 ">
     <div className=" text-3xl font-bold text-center"><h1>My Todo List</h1></div>
   <div className="flex items-center justify-center gap-4 flex-wrap w-full">
<Inputbox  />
<Add addtodo = {addtodo}/>
<Sort />
</div>
 <div className="bg-blue-500 w-full max-w-xl bg-gray-800 p-4 rounded-lg shadow-lg">
<List  deleteTodo={deleteTodo}  edit={edit}  clone={clone}  toggleDone={toggleDone} saveedit={saveedit}/>
</div>
{showDeleted && (

  <Delete_todo 
      todo={todo} 
      setTodo={setTodo} 
      deltodo={deltodo} 
      setDelete={setDelete}
  />
)}
<div className="flex gap-6 mt-4">
<button onClick={() => setShowDeleted(!showDeleted)}  className="px-4 py-2 bg-red-600 rounded hover:bg-red-700">
  {showDeleted ? "Hide Deleted Items" : "Show Deleted Items"}
</button>
<Save/>
</div>
</div>

 </>
 );
}

export default App
