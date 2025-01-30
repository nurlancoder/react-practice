// import { useState, useMemo } from 'react';
// import './Text.css'; 

// function Reversed() {
//   const [text, setText] = useState('');

//   const reversedText = useMemo(() => {
//     return text.split('').reverse().join('');
//   }, [text]);

//   return (
//     <div className="container">
//       <h1 className="title">Text Reverser</h1>
//       <input
//         type="text"
//         className="input"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Enter text"
//       />
//       <p className="output">
//         Reversed Text: <span>{reversedText}</span>
//       </p>
//     </div>
//   );
// }

// export default Reversed;




// import { useDispatch, useSelector } from "react-redux";
// import { increment, reset, decrement } from "./redux2/counterSlice";
// const Counter =()=>{

//     const count = useSelector((state)=> state.counter.value);
//     const dispatch = useDispatch()
//     return(

//       <div style={{textAlign:"center",  marginTop:"50px"}}>   
//       <h1>Sayğac: {count}</h1>
//       <button onClick={() => dispatch(increment())}>Artır</button>
//       <button onClick={() => dispatch(decrement())}>Azalt</button>
//       <button onClick={() => dispatch(reset())}>Sıfırla</button>
//       </div>
//     )
// }
// export default Counter;



import { AuthProvider } from "./context/authContext";
import Profile from "./components/Profile";
import Login from "./components/Login";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Login />
      <Profile />
    </AuthProvider>
  );
}

export default App;
