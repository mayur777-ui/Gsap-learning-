
// gsap.to(".box1",{
//     x:1000,
//     duration:2,
//     delay:1,
//     // borderRadius:"50%",
//     // ease: "easeIn",
//     rotate:360,
//     repeat:-1,
//     yoyo:true

// })

// gsap.from(".box2", {
//     opacity:0,
//     duration:3,
//     delay:1, 
//     ease: "power1.inOut",
//     scale:0,
//     borderRadius:"0"
// })

// gsap.to(".box2",{
//     borderRadius:"50%",
//     duration:1,
//     delay:4
// })

// gsap.from('h1',{
//     y:300,
//     x:200,
//     duration:2,
//     // color:'white',
//     delay:1,
//     opacity:0,
//     stagger:0.3
// })




// gsap.to(".box1",{
//     x:1500,
//     rotate:360,
//     duration:1.5,
//     delay:1
// })


// gsap.to(".box2",{
//     x:1500,
//     backgroundColor:"white",
//     duration:1.5,
//     delay:2.5,
// })


// gsap.to(".box3",{
//     x:1500,
//     borderRadius:"50%",
//     duration:1.5,
//     delay:6.5
// })


// var tl =  gsap.timeline()


// tl.to(".box1",{
//     x:1300,
//     duration:2,
//     delay:1
// })
// tl.to(".box2",{
//     x:1500,
//     duration:2,
//     delay:1
// })
// tl.to(".box3",{
//     x:1500,
//     duration:2,
//     delay:1
// })


var tl =  gsap.timeline()


tl.from("h2",{
    y:-30,
    opacity:0,
    duration:1,
    delay:0.5
})

tl.from("li",{
    y:-30,
    opacity:0,
    duration:1,
    stagger:0.3
})