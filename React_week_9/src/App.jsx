import { useEffect, useState } from "react";

//useEffect , dependency array,cleanups
function App(){
  const [count,setCount]=useState(0);
  function increase(){
    setCount(count=>count+1);
  }

   return<div>
    <Counter count={count}></Counter>
    <button onClick={increase}>Increase.</button>
   </div>
}

//mounting,re-rendering,unmounting
function Counter(props){
  useEffect(function(){
    console.log("mount");

    return function(){
      console.log("unmount");
    }
  },[]);
  useEffect(function(){
    console.log("Count has changed");
  },[props.count]);

  return <div>
    Counter! {props.count}
  </div>
}



// function App() {
  
//   //conditional rendering
//   let [counterVariable,setCounterVariable]=useState(true);

//   useEffect(function(){
//     setInterval(function(){
//       setCounterVariable(c=>!c);
//     },5000)
//   },[]);
//   return (
//     <>
//       <div>
//         <h1>Hi there.</h1>
//       </div> 
//       {counterVariable ? <Counter></Counter>: null}
//       <h2>hi</h2>
      
//     </>
//   )
//   //mounting,re-rendering,unmounting
//   //component
//   function Counter(){
//     const [count,setCount]=useState(0);
//     // setinterval
    
//     //hooking into the lifecycle events of react
//     // console.log("counter");
//     // setInterval(function(){
//     //   setCount(count+1);
//     // },1000)

//     //using useEffect
//     //guard our setInterval from re-renderd
//     useEffect(function(){
//       setInterval(function(){
//       //  setCount(count =>count+1);
//       // },1000);

//       //every second it will call this setCount
//       setCount(function(count){
//         return count+1;
//       })
//       },1000);
//     },[]);//dependency array= [],cleanup,fetch-inside effect
    

  
//   //   function increaseCount(){
//   //      setCount(count+1);
//   //   }
//   //   function decreaseCount(){
//   //     setCount(count-1);
//   //   }
//   //  function resetCount(){
//   //   setCount(0);
//   //   }

//     return(
//     <>
//     <div>
//       <h1 id="text">{count}</h1>
//       {/* <button onClick={increaseCount}>IncreaseCount</button>
    
//     <button onClick={decreaseCount}>DecreaseCount</button>
//     <button onClick={resetCount}>ResetCount</button> */}
//     </div>
//     </>
//     );
//   }
// }

export default App
