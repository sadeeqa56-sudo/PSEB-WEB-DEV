let form=document.querySelector("#myForm")
let password=document.querySelector("#password")

form.addEventListener("submit",function(dets){
    dets.preventDefault();

   document.querySelector("#passwordError").textContent="";
   document.querySelector("#emailError").textContent="";

   const emailregix= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   const passwordregix= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   let emailss=emailregix.test(email.value);
   let paswordss=passwordregix.test(password.value);

   let isvalid=true;

   if(!emailss){
    document.querySelector("#emailError").textContent="Email is incorrect";
    document.querySelector("#emailError").style.display="block";
    isvalid=false;
   }
    
    if(!paswordss){
    document.querySelector("#passwordError").textContent="Password is incorrect" ;
    document.querySelector("#passwordError").style.display="block";
    isvalid=false;
   }

   if(isvalid){
    document.querySelector("#Sucesslogin").textContent="Everthing is correct ";
   }

})