

// import {useState} from "react";

import { useState } from "react"


// function Task(){

//     const [data , setData] = useState("")
//     const [todo , setTodo] = useState([])
//     const [edit , setEdit] = useState(null)


// function additem(){
//     if(data === "")return

//     if(edit !== null){
//         const update = todo.map((key , index) => 
//         index === edit ? data : key)
//         setTodo(update)
//         setEdit(null)
//     }else{
//         setTodo([...todo , data])
//     }
//     setData("")
// }

// function edititem(index){
//      setData(todo[index])
//      setEdit(index)
// }


// function removeitem(indexx){
//      const remove = todo.filter((r , i) => i !== indexx)
//      setTodo(remove)
// }

//     return(
//         <>
//            <input type="text" 
//            placeholder="type here.."
//            value={data}
//            onChange={(e) => setData(e.target.value)}/>
//            <button onClick={additem}>Add</button>


//            <ul>
//             {todo.map((key ,id) => (
//                 <li key={id}>{key}{" "}
//                 <button onClick={() => removeitem(id)}>remove</button>
//                 <button onClick={() => edititem(id)}>edit</button></li>
//             ))}
//            </ul>
//         </>
//     )
// }

// export default Task;











// function App(){
//     const [data , setData] = useState("")
//     const [todo , setTodo] = useState([])
//     const [edit , setEdit] = useState(null)
//     const [issubmit , setsubmit] = useState(false)


//     function additem(){
//         if(data === "")return

//         if(edit !== null){
//             const update = todo.map((key , index) => 
//             index === edit ? data : key)
//             setTodo(update)
//             setEdit(null)
//         }else{
//             setTodo([...todo , data])
//         }
//         setData("")
//     }

//     function edititem(index){
//        setData(todo[index])
//        setEdit(index)
//     }

//     function removeitem(index){
//         const remove = todo.filter((r , i) => i !== index)
//         setTodo(remove)
//     }

 
//     function submit(){
//       setsubmit(true)

        
//     }
//     return (
//         <>
//         <input type="text"
//         placeholder="enter..."
//         value={data}
//         onChange={(e) => setData(e.target.value)} />

//         <button onClick={additem}>add</button>


//         <ul>
//             {todo.map((key ,id) => (
//                 <li key={id}>{key} 
//                 <button onClick={() => removeitem(id)}>remove</button>
//                 <button onClick={() => edititem(id)}>edit</button>
//                 <button onClick={submit}>{issubmit ? "submited ✅" : "submit"}</button></li>
//             ))}
//         </ul>
//         </>
//     )
// }


// export default App







// function App(){
//     const [data , setData] = useState("")
//     const [todo , setTodo] = useState([])
//     const [edit , setEdit] = useState(null)
//     const [issubmit , setSubmit] = useState(false)

//     function additem(){
//         if(data === "")return

//         if(edit !== null){
//             const update = todo.map((key , index) => 
//             index === edit ? data : key)

//             setTodo(update)
//             setEdit(null)
//         }else{
//             setTodo([...todo , data])
//         }
//         setData("")
//     }


//     function edititem(index){
//         setData(todo[index])
//         setEdit(index)
//     }


//     function removeitem(indexx){
//            const remove = todo.filter((r,i) => i!== indexx)
//            setTodo(remove)
//     }

//     function submitlogic(){
//         setSubmit(true)
//     }

//     return(
//         <>
//          <input type="text"
//          placeholder="text..."
//          value={data}
//          onChange={(e) => setData(e.target.value)} />

//          <button onClick={additem}>add</button>


//          <ul>
//             {todo.map((key , id)=> (
//                 <li key={id}>{key} 
//                 <button onClick={() => removeitem(id)}>remove</button>
//                 <button onClick={() => edititem(id)}>edit</button>
//                 <button onClick={submitlogic}>{issubmit ? "submited ✅" : "submit"}</button></li>
//             ))}
//          </ul>
//         </>
//     )
// }

// export default App







// function additems(){
//     if(data === "")return 
//     setTodo([...todo , data])
//     setData("")
// }


// function removeitem(index){
//      const remove = todo.filter((i , j)=> j !== index)
//      setTodo(remove)
// }