var main = document.querySelector(".main");
var cursor = document.querySelector(".cursor");
var img = document.querySelector(".image")
var overlay = document.querySelector(".overlay")
main.addEventListener("mousemove",(e)=>{
   gsap.to(".cursor",{
    x:e.x,
    y:e.y,
    // ease:"back.out"
   })
})

img.addEventListener('mouseenter',()=>{
    console.log("hello");
    cursor.innerText = "view more";
    gsap.to('.cursor',{
        scale:4,
        duration:1
    })
})

img.addEventListener('mouseleave',()=>{
    cursor.innerText = "view more";
    gsap.to('.cursor',{
        scale:1,
        duration:1
    })
})