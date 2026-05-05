// import { useState } from "react"

// function Demo(){
//     const [data , setData] = useState("")
//     const [todo , setTodo] = useState([])
//     const [edit , setEdit] =useState(null)

// function edititem(){
//     if(user === "")return

//     if(edit !== null){
//         const update = todo.map((value , index) => 
//         index === edit ? data : value)
//         setTodo(update)
//         setEdit(null)
//     }else{
//         setTodo([...todo , data])
//     }
//     setData("")
// }




//     function remoevitem(index){
//         const remove = todo.filter((_,i) => i !== index)
//         setTodo(remove)
//     }
//     return(
//         <>
//            <input type="text"
//            placeholder="nnnn"
//            value={data}
//            onChange={(e) => setData(e.target.value)} />

//            <button onClick={additem}>add</button>


//            <ul>
//             {todo.map((pass , key) => (
//                 <li key={key}>{pass} 
//                 <button onClick={() => remoevitem(key)}>remoev</button></li>
//             ))}
//            </ul>
//         </>
//     )
// }


// export default Demo






















// import { useState } from "react"
// import Demo from "./components/Demo"




// function App(){

//     const [data , setData] = useState("")
//     const [todo , setTodo] = useState([])
//     const [edit , setEdit] = useState(null)

//     function additem(){
//        if(data === "")return

//        if(edit !== null){
//         const update = todo.map((value , index) => 
//             index ===  edit ? data : value
//          )
//         setTodo(update)
//         setEdit(null)
//        }else{
//         setTodo([...todo , data])
//        }
//        setData("")
//     }


//     function edititem(index){
//         setData(todo[index])
//         setEdit(index)
//     }
    
//     function removeitem(value) {
//        const remove = todo.filter((j , i) => i !== value)
//        setTodo(remove);

//     }
  
//     return (
//         <>
//          <input type="text"
//         placeholder="Enter ..." 
//         value={data}
//          onChange={(e) => setData(e.target.value)}/>


//          <button onClick={additem}>Add</button>



//          <ul>
//             {todo.map((pass , key) => (
//                 <li key={key}>{pass} <button onClick={() => removeitem(key)}>remove</button>
//                 <button onClick={() => edititem(key)}>edit</button></li>
//             ))}
//          </ul>

//          <Demo/>
         
//         </>
       
//     )
// }


// export default App;




// import React from 'react'
// import Task from './components/task'

// function App() {
//   return (
//     <div>
//       <Task/>
//     </div>
//   )
// }

// export default App