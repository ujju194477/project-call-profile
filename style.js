function showForm(){
    
    document.getElementsByClassName('form-container')[0].style.visibility="visible"
}

function hideForm() {
    
    document.getElementsByClassName(`form-container`)[0].style.visibility="hidden"
}

let submit=document.querySelector(".submit");
const form=document.querySelector(".form");

 const imageurlInput=document.querySelector(
    "input[placeholder='https://example.com/photo.jpg']"
);


 const fullnameInput=form.querySelector(
   "input[placeholder='Enter Full Name']"
);
const hometownInput=form.querySelector(
     "input[placeholder='Enter Home Town']"
 );

 const purposeInput=form.querySelector(
     "input[placeholder='Quick appoinment note']"
 );

  const purposeInputdffd=form.querySelector(
     "input[placeholder='Quick appoinment note']"
 );
 const categoryradio=form.querySelectorAll(
     "input[name='Category']"
);

form.addEventListener("submit",function(evt){
    evt.preventDefault();

   const  imageurl=imageurlInput.value.trim();
     const fullname=fullnameInput.value.trim();
   const   hometown=hometownInput.value.trim();
  const purpose=purposeInput.value.trim();

  let selected=false;
 categoryradio.forEach(function(cat){
     if(cat.checked){
         selected=cat.value;
     }

})


    if(imageurl==="" ){
    alert("please enter an Image url.");
return;
    }

    if(fullname===""){
         alert("please enter an Full Name.");
       return;
     }

      if(hometown==="" ){
     alert("please enter an HomeTown.");
return;
    }
 if(purpose==="" ){
    alert("please enter an purpose.");
 return;
     }

if(!selected){
   alert("please select a category");
 return;
 }


 function saveToLocalStorage(obj){
    if(localStorage.getItem("tasks")===null){
     let oldTasks=[];
     oldTasks.push(obj);
    localStorage.setItem("tasks",JSON.stringify(oldTasks));

    }else{
        let oldTasks=localStorage.getItem("tasks");
        oldTasks=JSON.parse(oldTasks);
        oldTasks.push(obj);
        localStorage.setItem("tasks",JSON.stringify(oldTasks));
        
    }


    
}


 saveToLocalStorage({
        imageurl,
        fullname,
        hometown,
        purpose,
        selected,
    });

    form.reset();
    

});




    




