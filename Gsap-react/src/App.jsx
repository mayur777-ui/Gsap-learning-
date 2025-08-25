import { useState,useRef } from 'react'
import './App.css';
import { useGSAP } from "@gsap/react";
import gsap from 'gsap/gsap-core';
function App() {
  
  const [move,setmove] = useState(0);
  // useGSAP(() => {
  //   gsap.from('.box', {
  //     y: -500,
  //     rotate:360,
  //     duration: 2,
  //     delay: 1,
  //     opacity:0,
  //     scale:0,
  //     repeat: -1,
  //   });
  // },{scope:'.container'});
  const random = gsap.utils.random(-100,500,10);
  const handleClick = () =>{
    setmove(random);
    console.log(random);
    
  }
  useGSAP(()=>{
    gsap.to('.circle',{
      x:move,
      duration:1,
      delay:0.3
    })
  },[move])
  return (
    <>
     {/* <main> */}
      {/* <div ref={gsapRef} className="box">

      </div> */}
      {/* <div className="container">
        <div className="circle"></div>
        <div className="box"></div>
      </div>
      <div className="secContainer">
        <div className="circle"></div>
        <div className="box"></div>
      </div> */}
      {/* <button onClick={handleClick}>move</button>
        <div className="circle"></div>
     </main> */}
    </>
  )
}

export default App
