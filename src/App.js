//import React,{useEffect,useState} from 'react';
//------------------------------------
import React, { useReducer } from 'react';
const initialState = { count: 0 };
const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    default:
      throw new Error();
  }
};
//-------------------
//import React,{createContext,useState} from 'react';
//import Component from './component';
//export const appContext = createContext();




function App() {
//    const [alaram,setAlaram] = useState(null);
//    useEffect(() => {
//    console.log("Alaram is ringing");
//    },[alaram]);
//--------------------------
      const [state, dispatch] = useReducer(reducer, initialState);
      const handleINCREMENT = () => {
        dispatch({ type: 'INCREMENT' });
      };
      const handleDECREMENT = () => {
        dispatch({ type: 'DECREMENT' });
      };
//-------------------------
//         const [data,setData] = useState(0);

  return (
//    <div>
//        <button onClick={()=>setAlaram(true)}>Set Alaram</button>
//    </div>
//---------------------------
    <div>
        <h1>Reducer Example</h1>
        <p>Count: {state.count}</p>
        <button onClick={handleINCREMENT}>Increment</button>
        <button onClick={handleDECREMENT}>Decrement</button>
    </div>
//-----------------------------
//    <div style={{textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center"}}>
//        <appContext.Provider value={{data,setData}}>
//            {data}
//            <Component />
//        </appContext.Provider>
//    </div>

  );
}

export default App;
