let menu = document.querySelector('.fa-bars');
let sider = document.querySelector('.full');

var tl =  gsap.timeline()
menu.addEventListener('click',()=>{
    sider.style.display = 'block';
    tl.from(".full",{
    right: -300,
    opacity:0,
    duration:1,
    delay:0.5
})

    tl.from('.full h4',{
        x:20,
        y:30,
        duration:0.5,
        stagger:0.3,
        opacity:0
        })
    tl.from('.full i',{
        y:-20,
        x:30,
        duration:0.5,
        opacity:0,
       ease: "elastic.in(1,0.1)"
    })
})


let close = document.querySelector('.bx-x');
close.addEventListener('click',()=>{
    sider.style.display = 'none';
})






// tl.from("li",{
//     y:-30,
//     opacity:0,
//     duration:1,
//     stagger:0.3
// })