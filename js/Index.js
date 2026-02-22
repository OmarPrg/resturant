//the function of navbar  drop list 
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

// this part is handling things when user scroll 
window.onscroll=()=>{ 
  // the function of the scroller on the right bottom of the page  
   function scrollerFun(){ 
    const scroller=document.getElementById('scroller');
    let value=scrollY;
    if(value>600){ 
   scroller.style.display='flex';
   }
   else{scroller.style.display='none'}
   }

   // the function that make the Table view in home page 
function TableView(){ 
    var moveImage=document.getElementById('moveImage');
    let value=scrollY
     let width=window.innerWidth;
  if(width>771){ 
        value-=2350;
       let final=-120;
       final+=value/5;
       moveImage.style.top=final+ 'px';
   
  }
  else{ 
      value-=3234;
      let final=-200;
      final+=value/5;
      moveImage.style.top=final + 'px';
   
  }
 }

 scrollerFun();
 TableView();
}


//this part is resposable to update the slider of the comments in home page 
let currentIndex = 0;
const totalComments = 4;

function updateSlider(status) {
    let x=currentIndex;
   let commentsContainer=document.querySelector('.comments')
    

    if(status=="+"){ 
       x++;
    }
    else{x--;}
         if(x>3){ 
             x-=4;
         }
         if(x<0){
            x+=4;
         }
        currentIndex=x;

    const translateX = -currentIndex * 25;
    commentsContainer.style.transform = `translateX(${translateX}%)`;
 
}
setInterval(()=>{ updateSlider('+')},4000);





document.getElementById('scroller').addEventListener('click',()=>{ 
    scrollTo({
    top: 0,
    behavior: 'smooth'
})});  
function handelResize(){ 
const width=window.innerWidth;
if(width>=772){ 
 document.querySelector(".NavBar__Links ul").style.height='auto';
 
} 
else{
     document.querySelector(".NavBar__Links ul").style.height='0';

}
 }


// handelResize();

window.addEventListener('resize',handelResize);



