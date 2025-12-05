
import RecoilRoot, { useRecoilValue, useSetRecoilState } from 'recoil';
import React, { useState,atom } from "react";
import { counterAtom } from './assets/store/atoms/counter';

function App(){
  return <>
  <RecoilRoot>
  <Counter/>
  </RecoilRoot>
  </>
}

function Counter(){
const count=useRecoilValue(counterAtom);
  return <div>
    {count}
    <Increase />
    <Decrease />
  </div>
}

function Increase(){
  const setCount=useSetRecoilState(counterAtom);
  function increase(){
    setCount(c=>c+1);
  }
  return <div>
    <button onClick={increase}>Increase.</button>
  </div>
}

function Decrease(){
  const setCount=useSetRecoilState(counterAtom);
  function decrease(){
    setCount(c=>c-1);
  }
  return <div>
    <button onClick={decrease}>Decrease.</button>
  </div>
}

export default App;





// import React, { useEffect, useRef } from "react";

// function useDebounce(originalFn){
//   const currentClock=useRef();
  
//   const fn=()=>{
//     clearTimeout(currentClock.current);
//     currentClock.current=setTimeout(originalFn,30);
//   }
//   return fn
// }

// function App(){
//   function sendDataToBackend(){
//     fetch("api.amazon.com/search/");
//   }
//   const debounceFn=useDebounce(sendDataToBackend)
//   return<>
//     <input type="text" onClick={debounceFn} />
//   </>
// }

// export default App;




// import React, { useState } from "react";
// import { usePrev } from "./assets/hooks/use-prev";

// //usePrev
// function App(){
//   const [state,setState]=useState(0);
//   const prev=usePrev(state);
//   return (
//         <>
//         <p>Hi there</p>
//         <p>{state}</p>
//         <button onClick={()=>{
//           setState((curr)=>curr+1);
//         }}>
//           Click Me.
//         </button>
//         <p>The previous value was {prev}.</p>
//         </>
//   );
// }

// export default App;




// import React, { useEffect, useState } from "react";
// import { useFetch, usePostTitle } from "./assets/hooks/useFetch";

// function App(){
//   const {finalData}=useFetch("https://jsonplaceholder.typicode.com/posts/1",10);
//   return (
//     <div>
//       hi there.
//       <div>
//         <p>{JSON.stringify(finalData)}</p>
//       </div>
//     </div>
//   )
// }

// export default App;







// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// // Custom hook
// function useCount() {
//   const [count, setCount] = useState(0);
//   function increase() {
//     setCount(count + 1);
//   }
//   return {
//     count: count,
//     increase: increase
//   };
// }

// function App() {
//   return <div>
//     <Counter/>
//     <Counter/>
//     <Counter/>
//   </div>
// }
// function Counter(){
//   const { count, increase } = useCount(); // Destructure the returned object correctly
//   return (
//     <>
//       <button onClick={increase}>Increase {count}.</button>
//     </>
//   );
// }

// export default App;
