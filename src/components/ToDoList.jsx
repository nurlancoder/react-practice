// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addTodo } from "../redux/action";
// import "./ToDoList.css"; 

// const ToDoList = () => {
//   const [text, setText] = useState("");
//   const todos = useSelector((state) => state.todos);
//   const dispatch = useDispatch();

//   const handleAddText = () => {
//     if (text.trim()) {
//       dispatch(addTodo(text));
//       setText("");
//     }
//   };

//   return (
//     <div 
//         style={{
//             maxWidth: "600px",
//             margin: "50px auto",
//             padding: "20px",
//             backgroundColor: "#f9f9f9",
//             borderRadius: "10px",
//             boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
//             fontFamily: "Arial, sans-serif",
//           }}
//     >
//       <h1 
//       style={{
//             marginBottom: "20px",
//             textAlign: "#center",
//             fontWeight: "bold",
//             fontSize: "24px",
//             }}
//       >To-Do List</h1>
//       <div 
//       style={{
//         display: "flex",
//         gap: "10px",
//         marginBottom: "20px",
//       }}
//       >
//         <input
//           type="text"
//           placeholder="Add a new text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />
//         <button onClick={handleAddText}>Add</button>
//       </div>
//       <ul>
//         {todos.map((t, index) => (
//           <li key={index}>{t}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ToDoList;
