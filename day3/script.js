var initialPath = `M 10 100 Q 600 100 1400 100`

var FinalPath = `M 10 100 Q 600 100 1400 100`

var string = document.querySelector(".box");

string.addEventListener("mousemove", (e)=>{
    initialPath = `M 10 100 Q ${e.x} ${e.y} 1400 100`;
    console.log( initialPath)
    gsap.to("svg path",{
        attr:{d: initialPath },
        duration:0.3,
        ease:"power3.out"
    })
} )

string.addEventListener("mouseleave", ()=>{
      gsap.to("svg path",{
        attr:{d: FinalPath},
        duration:0.5,
        ease:"elastic.out(1,0.2)"
    })
} )