let breackText = ()=>{
    let  h1text  = document.querySelector('h1').textContent;


let splitedText = h1text.split('')
let clutter = ""
let half = Math.floor(splitedText.length/2);
splitedText.forEach((i,idx)=>{
    if(idx < half){
        clutter += `<span class="firstHalf">${i}</span>`;
    // }else if(idx == half){
    //     clutter += `<span class="between">${i}</span>`;
    }else{
        clutter += `<span class="secondHalf">${i}</span>`;
    }
})
document.querySelector('h1').innerHTML = clutter;
}

breackText();

gsap.from('.firstHalf',{
    y:150,
    stagger: 0.3,
    opacity:0,
    delay:0.1
})


gsap.from('.secondHalf',{
    y:150,
    stagger: -0.3,
    opacity:0,
    delay:0.1
})


// gsap.from('.between',{
//     // y:50,
//     // stagger: 0.3,
//     opacity:0,
//     delay:0.1
// })