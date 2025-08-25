


// gsap.from(".page1 .box", {
//     scale:0,
//     duration:2,
//     delay:1,
//     rotate:360
// })
// gsap.from(".page2 .box", {
//     scale:0,
//     duration:2,
//     delay:1,
//     rotate:360,
//     scrollTrigger: ".page2 .box"
// })
// gsap.from(".page3 .box", {
//     scale:0,
//     duration:2,
//     delay:1,
//     rotate:360,
//     scrollTrigger:{
//         trigger: '.page3 .box',
//         scroller:'body',
//         markers:true,
//         // start: "top 60%",
//         scrub:true
//     }
// })


gsap.from(".page2 h1",{
    transform:"translateX(-50%)",
    scrollTrigger:{
        trigger:".page2",
        scroller:"body",
        markers:true,
        start:"top 0%",
        end: "top -150%",
        scrub:2,
        pin:true,
    }
})