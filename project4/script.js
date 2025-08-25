window.addEventListener("wheel",(e)=>{
    if(e.deltaY > 0){
        gsap.to(".marqe",{
        transform:"translateX(-200%)",
        duration:4,
        repeat:-1,
        ease:"none",
    })

    gsap.to('.marqe img',{
        rotate:180,
    })
    }else{
        gsap.to(".marqe",{
        transform:"translateX(0%)",
        duration:4,
        repeat:-1,
        ease:"none"
        // yoyo:true,
    })
    gsap.to('.marqe img',{
        rotate:0,
    })
    }
})

