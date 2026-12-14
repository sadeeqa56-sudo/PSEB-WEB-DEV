// let result = document.querySelectorAll(".text");
// let name=document.querySelector(".name").innerHTML="<i>wellcome sadeeq</i>"
// // document.write(name)

// console.log(result[0]);
// console.log(result[1]);
// console.log(result[2]);




// let device=document.querySelector(".selected")
// let select=document.querySelector("select")


// select.addEventListener("change", function(dets){
//     device.textContent=`${dets.target.value} Deivce Slected`
    
// })

let nam=document.querySelector("#name");
let form=document.querySelector(".form");


form.addEventListener("submit",function(e){
    e.preventDefault();
    if(nam.value.length <= 4){
        document.querySelector("#hide").style.display="block"
    }
    else{
          document.querySelector("#hide").style.display="none"
    }
})

