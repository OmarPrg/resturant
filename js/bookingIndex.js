//navbar  list handeler on resizing 
let date=document.getElementById('reservation-date');
let timeSlot1=document.getElementById('timeSlot1');
let timeSlot2=document.getElementById('timeSlot2');
let timeSlot3=document.getElementById('timeSlot3');
let indoor=document.getElementById('indoor');
let outdoor=document.getElementById('outdoor');
let guestCount=document.getElementById('guestCount');
let name=document.getElementById('name');
let email=document.getElementById('email');
let selectCode=document.getElementById('selectCode');
let phoneNumber=document.getElementById('phoneNumber');
let validPhoneNumber=document.getElementById('validPhoneNumber');

// this part for nav bar because i can not merge the code of index js with booking page .
let list_IsOpen=false;
function listFunction(){ 
    let links=document.querySelector(".NavBar__Links ul");
    let dropList=document.querySelector(".NavBar__List");
    list_IsOpen=!(list_IsOpen);

    if(list_IsOpen){ 
      dropList.innerHTML=`<i class="fa-solid fa-xmark" ></i>`;
      links.style.height='300px';
    }
    else{ 
      dropList.innerHTML=`<i class="fas fa-bars"></i>`
      links.style.height='0px';
    }
  console.log('hhh')
}


    

          let currentStep = 1;
          let maxStep=0;

          // the form that contain data of the booking operation 
            let form={ 
                Date:null,
                TimeSlot:null,
                Area:null,
                guestNumber:1,
                Details:{  
                     Name:null,
                     Email:null,
                     Code:null,
                     PhoneNumber:null,
                     Vertification:false
                 }
            }
            
            function nextStep(nextStepNum) {
                // if(nextStepNum<currentStep){ 
                     
                // }
                const currentStepElement = document.getElementById(`step${currentStep}`);
                const nextStepElement = document.getElementById(`step${nextStepNum}`);
                
                if(nextStepNum>currentStep){
                if (!validateCurrentStep()) {
                    return;
                } }

                currentStepElement.style='display: none';

                nextStepElement.style='display: block';
               // that is for the icons bar under kazoku word 
                updateStepIndicator();

                currentStep=nextStepNum;
            }
           
            function validateCurrentStep() {
                switch (currentStep) {
                    case 1:
                        if (!form.Date) {
                            alert("Please select a date.");
                            return false;
                        }
                        return true;
                        
                        break;
                    case 2:
                        if (!form.TimeSlot) {
                            alert("Please select a time slot.");
                            return false;
                        }
                            return true;

                        break;
                    case 3:
                        if (!form.Area || !form.guestNumber) {
                            alert("Please select an area and specify the number of guests.");
                            return false;
                        }
                        return true;
                        break;
                    case 4:
                       if(!form.Details.Name||!form.Details.Email||!form.Details.Code||!form.Details.PhoneNumber){ 
                          alert("Please select an area and specify the number of guests.");
                          return false;
                       }
                          return true;

                        break;
                    case 5: 
                         if(!form.Details.Vertification){ 
                             alert('the secret number is not valid if you did\'t rescive massage with secret code make resend in below ');
                             return false
                         }
                         return true;
                         break;
                }
            }
            //these funtions is been excuted on html flile . and it's role to put the value user choised in the form object 
            function dateValue(element){ 
                 form.Date=element.value;
                 maxStep=1;
            }
            function selectTimeSlot(element) {
              let  selectedTimeSlot = element.textContent;
                document.querySelectorAll('.timeSlot').forEach(slot => slot.classList.remove('selected'));
                element.classList.add('selected');
                form.TimeSlot=selectedTimeSlot;
                maxStep=2
            }
             function selectArea(element) {
              let  selectedArea = element.textContent;
                document.querySelectorAll('.areaOption').forEach(area => area.classList.remove('selected'));
                element.classList.add('selected');
                form.Area=selectedArea;
                maxStep=3;
            }
             function changeGuestCount(value){ 
               if(+guestCount.textContent<=1){ 
                 document.getElementById('minus').setAttribute('disabled','');
               }
               else{
                 document.getElementById('minus').removeAttribute('disabled');

               }
                let finalVal=  +guestCount.textContent + value;
               guestCount.textContent=finalVal;
                if(+guestCount.textContent<=1){ 
                 document.getElementById('minus').setAttribute('disabled','');
               }
               else{
                 document.getElementById('minus').removeAttribute('disabled');

               }
               form.guestNumber=+guestCount.textContent;
               maxStep=3;
             }
             function agentDetails(){ 
                 form.Details={ 
                     Name:name.value,
                     Email:email.value,
                     Code: selectCode.value,
                     PhoneNumber: phoneNumber.value
                 }
                  maxStep=4;                 
             }
            
            //update the icon bar that under kazuko word 

         function updateStepIndicator() {
                const stepIcons = document.querySelectorAll('.step');
                stepIcons.forEach((icon, index) => {
                    if (index < maxStep) {
                        icon.classList.add('active');
                    } else {
                        icon.classList.remove('active');
                    }
                });
            }
            
          
   
//            async  function ValidateCode(code){ 
//                       try {
//                 const response = await fetch('http://localhost:3000/api/validateCode', {
//                 method: 'POST',
//                 headers: {
//                      'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                      'email': form.Details.Email,           
//                      'code': code
//                 })
//                  });

//                 const result = await response.json();
//                 console.log('result is ',result);
//                 console.log(result.isValid)
//                 if(result.isValid){ 
//                     console.log('valid');
//                     form.Details.Vertification=true;
//                     return true;
//                 }
//                 if(!result.isValid){
//                     console.log('wrong');
//                     form.Details.Vertification=false;
//                 return false;}
//                 } catch (error) {
//                 console.error('Error:', error);
//                 return false;
//                 }
//             }
//            async function sendCode() {

//                try {
//                 const response = await fetch('http://localhost:3000/api/sendCode', {
//                 method: 'POST',
//                 headers: {
//                      'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                      'email': form.Details.Email,           
//                      'phoneNumber':form.Details.Code+ form.Details.PhoneNumber 
        
//                 })
//                  });

//                 const result = await response.json();
//                 console.log("the code send is ",result.CodeSend)
//                return result.CodeSend;
//                 } catch (error) {
//                 console.error('Error:', error);
//                 }
//                  }

//            function ValidPhoneNumber(){  
//                      vlidPhoneNumber.textContent= form.Details.Code+form.Details.PhoneNumber;
//                  }
 
 
//             function moveFun(index ) {
//       const Field = document.getElementById(`feild${index}`);
//       const inputValue = Field.value;
      
//       if (inputValue.length == 1 && index<4) {
//         const nextInput = document.getElementById(`feild${index+1}`)
        
//           nextInput.focus();
//        }

//        async function verificationFun(){
//         let vertifyBtn=document.querySelector('.vertify')
//         var counter=0;
//         let Code='';
//         for( let g=1;g<5;g++){ 
//          let feild=document.getElementById(`feild${g}`);
//          if(feild.value){ 
//             counter+=1;
//             Code+=feild.value;
//          }
        
//         }
        
//         if(counter==4){ 
//             // let vertified= codeVertification(index,Field);
//              let validCode= await ValidateCode(Code);
//              console.log('valid code is ',validCode);
//             if(validCode){
//                   form.Details.Vertification=true;
//                      vertifyBtn.removeAttribute('disabled');

              
//             }
//               else{
//                 console.log('i here in disabled ')
//                  form.Details.Vertification=false; 
//                 vertifyBtn.disabled =true;
                  
//               }
// //               if(form.Details.Vertification){ 
// //                                      vertifyBtn.removeAttribute('disabled');

// //               }
// //               else{                vertifyBtn.disabled =true;
// //  }
//               console.log('Vertification is ',form.Details.Vertification)
//         }
//         else{form.Details.Vertification=false; 
//              vertifyBtn.disabled =true;
//  }
      
//         }
//         verificationFun();
//                }
//            function  confirm(){ 
//         console.log(form);
//     document.querySelector('.nameConf').innerText=form.Details.Name;
//     document.querySelector('.phonenumberConf').innerText=form.Details.Code+form.Details.PhoneNumber;
//     document.querySelector('.emailConf').innerText=form.Details.Email;
//     document.querySelector('.dateConf').innerText=form.Date;  
//     document.querySelector('.timeConf').innerText=form.TimeSlot;
//     document.querySelector('.personsConf').innerText=`${form.guestNumber} People`;
   
//       maxStep=5;

//                }
//            function updateStepIndicator() {
//                 const stepIcons = document.querySelectorAll('.step');
//                 stepIcons.forEach((icon, index) => {
//                     if (index < maxStep) {
//                         icon.classList.add('active');
//                     } else {
//                         icon.classList.remove('active');
//                     }
//                 });
//             }



//            async function confirmBooking(){ 
//             async function backendConfirm(){ 
//                                  try {
//                 const response = await fetch('http://localhost:3000/api/confirmBooking', {
//                 method: 'POST',
//                 headers: {
//                      'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                      "form":form
//                 })
//                  });

//                 const result = await response.json();
//                 console.log('Success:', result);
//                 return result.Success;
//                 } catch (error) {s
//                 console.error('Error:', error);
//                 }
//             }
//             if(backendConfirm()){ 
//                  console.log('CONFERMIED');
//                  alert( 'your booking is complete now ');
//                  location.reload();
//             }
//             else{ 
//                  console.log('notConfirmed');
//             }
//            }
           
