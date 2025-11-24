function todo(){
    const [input,setInput] = useState("");
 const [todos,setTodo] = useState(()=>{
    const saved = localStorage.getItem("todos");
    return saved?(JSON.parse(saved)):[];
    
 });
 useEffect(()=>{
    console.log("Saving to LS:", todos);
    localStorage.setItem("todos",JSON.stringify(todos));
 },[todos]);

 const addtodo =()=>{
   if (input === "")
   {
      alert("Enter task");
      return;
   }
       const newtodo = {
        id : Date.now(),
        text : input,
        done : false,
        editing : false
       };
       setTodo([...todos,newtodo]);
       setInput("");
    };

const toggleDone =(id) =>
 {
    setTodo(  todos.map(t=>
        t.id === id ? {...t,done:!t.done}:t
    ))
 };

 const DeleteId = (id) =>{
    setTodo(todos.filter(t=>t.id !== id));
 }

 const edit = (id) =>{
    setTodo(todos.map(t=> t.id === id? {...t,editing:true}:t))
 }

 const saveedit = (id,newText) =>{
    setTodo(
        todos.map(t=>t.id === id?{...t,text:newText,editing:false}:t)
    )
 }

 const clone =(id)=>{
   const clone1 = todos.find(t=>t.id === id)
const clone2 = {
        ...clone1,
        id:Date.now()
                }
    setTodo([...todos,clone2]);
 }
};