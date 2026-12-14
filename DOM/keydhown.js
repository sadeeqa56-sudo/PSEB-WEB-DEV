// let h1=document.querySelector(".h1")

// window.addEventListener("keydown",function(dets){
//   if(dets.key===" "){
//     h1.textContent="SPACE"
//   }
//   else{
//     h1.textContent=dets.key
//   }
// })


let fieldInput=document.querySelector("#fieldInput")
let btn=document.querySelector("#btn")

btn.addEventListener("click",function(){
    fieldInput.click();
})

fieldInput.addEventListener("change",function(dets){
    let file=dets.target.files[0];
    if(file){
        btn.textContent=file.name;
    }
})


