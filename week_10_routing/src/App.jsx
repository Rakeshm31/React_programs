
import React, { createContext, useContext, useState } from 'react';
import { RecoilRoot, atom, useRecoilValue, useSetRecoilState } from 'recoil';

//as creating context 
const count = atom({
  key: 'countState', // unique ID (with respect to other atoms/selectors)
  default: 0, // default value (aka initial value)
});

function Parent() {
  return (
    <RecoilRoot>
      <Incrase />
      <Decrease />
      <Value />
    </RecoilRoot>
  );
}

function Decrease() {
  const setCount = useSetRecoilState(count);
  return <button onClick={() => setCount(count => count - 1)}>Decrease</button>;
}

function Incrase() {
  const setCount = useSetRecoilState(count);
  return <button onClick={() => setCount(count => count + 1)}>Increase</button>;
}

function Value() {
  const countValue = useRecoilValue(count);
  return <p>Count: {countValue}</p>;
}

// App Component
const App = () => {
  return <div>
    <Parent />
  </div>
};

export default App;





















































// import { createContext } from "react"
// import { useState } from "react"
// const BulbContext=createContext()

// //state-experiments  light bulb website
// function App(){
//   return <div>
//     <BulbContest.Provider>
//     <LightBulb/>
//     </BulbContest.Provider>
//   </div>
// }

// // constext API

// function LightBulb(){

//   //const [bulbOn,setBulbOn]=useState(true);

//   //bulbOn is a prop to the bulb state component
//   return <div>
//     <Bulbstate bulbOn={bulbOn}/>
//     <ToggleBulbState bulbOn={bulbOn} setBulbOn={setBulbOn}/>
//   </div>
// }

// function Bulbstate({bulbOn}){
//   //const [bulbOn,setBulbOn]=useState(true);
//     return <div>
//        {bulbOn?"Bulb on": "Bulb off"}
//     </div>
// }
// function ToggleBulbState({bulbOn,setBulbOn}){
//   function toggle(){
//     setBulbOn(!bulbOn);
//   }
//   return <div>
//     <button onClick={toggle}>Toggle the bulb.</button>
//   </div>
// }

// export default App;






























// // import { useRef, useState } from "react"


// // // a clock with start and stop button
// // function App(){
// //    const [currentCount,setCurrentCount]=useState(1);
// //    const timer=useRef();
   
// //    function startClock(){
// //       let value=setInterval(function() {
// //         setCurrentCount(c=>c+1)
// //       }, 1000);
// //       timer.current=value;
// //    }
// //    function stopClock(){
// //     console.log(timer)
// //     clearInterval(timer.current);
// //    }

// //    return <div>
// //     {currentCount}
// //     <br />
// //     <button onClick={startClock}>Start</button>
// //     <button onClick={stopClock}>Stop</button>
// //    </div>
// // }

// // export default App


// // import { useRef } from "react";
// //  function App(){
// //   const inputRef=useRef();
// //   function focusOnInput(){
    
// //     //document.getElementById("name").focus();
// //     inputRef.current.focus();
// //   }
// //   return <div>
// //     Sign up.
// //     <input ref={inputRef} id="name" type={"text"}></input>
// //     <input type={"text"}></input>
// //     <button onClick={focusOnInput}>Submit</button>
// //   </div>
// //  }

// //  export default App;





// // import {Routes,BrowserRouter,Route,Link,useNavigate, Outlet} from "react-router-dom"

// // // single page application
// // function App(){
// //   return <div>
// //     <BrowserRouter>
// //    <Routes>
// //       <Route path="/neet" element={<Layout/>}>
// //       <Route path="/neet/online-class-11" element={<Class11program/>}></Route>
// //       <Route path="/neet/online-class-12" element={<Class12program/>}></Route>   
// //       {/* <Route path="/" element={<Landing/>}></Route>   */}
// //       <Route path="*" element={<ErrorPage></ErrorPage>}></Route>
// //       </Route>
// //     </Routes>
// //     </BrowserRouter>
    
// //   </div>
// // }

// // function Layout(){
// //   //total height=100vh 
// //   return <div style={{height:"100vh"}}> 
// //      <Link to="/">Rakesh</Link><br></br>
// //     <Link to="/neet/online-class-11">class11</Link><br></br>
// //     <Link to="/neet/online-class-12">class12</Link><br></br>
// //     <div style={{height:"90vh",background:"red"}}>
// //       <Outlet/>
// //     </div>
// //     footer | contact us
// //   </div>
// // }

// // function ErrorPage(){
// //   return <div>
// //     Sorry page not found.
// //   </div>
// // }

// // // function Landing(){
// // //   return <div>
// // //     Hi there i am raki.
// // //   </div>
// // // }
// // function Class11program(){
// //   return <div>
// //     Neet programs for class 11th.
// //   </div>
// // }
// // function Class12program(){
// //   const naviagte=useNavigate();
// //   function redirecter(){
// //     naviagte("/");
// //   }
// //   return <div>
// //     Neet programs for class 12th.
// //     <button onClick={redirecter}>Go back to the Landing page.</button>
// //   </div>
// // }

// // export default App;

//import React, { useState } from "react";

// const Light1 = ({ isOn }) => {
//   return <div> Light is {isOn ? 'ON' : 'OFF'}.</div>;
// };

// const Light2 = ({ toggle }) => {
//   return <div><button onClick={toggle}>Toggle Light</button></div>;
// };

// function App() {
//   const [isOn, setLight] = useState(false);

//   const toggle = () => {
//     setLight((prev) => !prev); 
//   };

//   return (
//     <div>
//       <Light1 isOn={isOn} />
//       <Light2 toggle={toggle} />
//     </div>
//   );
// }
// 

// import React, { createContext, useContext, useState } from 'react';

// const countContext = createContext();

// // Wrapper component to provide context
// export function CountProvider({ children }) {
//   const [count, setCount] = useState(0);
//   return (
//     <countContext.Provider value={{ count, setCount }}>
//       {children}
//     </countContext.Provider>
//   );
// }

// function Parent() {
//   return (
//     <>
//       <CountProvider>
//         <Increase />
//         <Decrease />
//         <Value />
//       </CountProvider>
//     </>
//   );
// }

// function Decrease() {
//   const { count, setCount } = useContext(countContext); 

//   return <button onClick={()=>setCount(count-1)}>Decrease</button>;
// }

// function Increase() {
//   const { count, setCount } = useContext(countContext);
//   return <button onClick={()=>setCount(count+1)}>Increase</button>;
// }

// function Value() {
//   const { count } = useContext(countContext); 
//   return <p>Count: {count}</p>;
// }

// // App Component
// const App = () => {
//   return <div>
//     <Parent />
//   </div>;
// };

// export default App;






















// // // function App(){
// // //     return <div style={{display:"flex"}}>
// // //       <Card ><div style={{color:"green"}}>
// // //         What do you want to post <br/><br/>
// // //         <input type={"text"}/>
// // //         </div>
// // //       </Card>
// // //       <Card ><div>hi there</div></Card>
// // //     </div>
// // // }

// // // function Card({children}){
// // //   return <div style={{background:"black",borderRadius:10,color:"white",padding:10,margin:10}}>
// // //     {children}
// // //   </div>
// // // }

// // // export default App;