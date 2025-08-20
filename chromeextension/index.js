
let myleads=[]
const inputEl=document.getElementById("input-el");
const ulEl=document.querySelector("#ul-el")
const btnEl=document.getElementById("sav-btn");
const delEl=document.getElementById("del-btn");
const tabEl=document.getElementById("sav-tab");
const leadsFromLocalStrogae=JSON.parse(localStorage.getItem("myleads"))


tabEl.addEventListener("click",function(){
   chrome.tabs.query({active:true,currentWindow: true},function(tabs){
      myleads.push(tabs[0].url)
   localStorage.setItem("myleads",JSON.stringify(myleads));
   render(myleads)  
   })
  
   
})

if(leadsFromLocalStrogae){
   myleads=leadsFromLocalStrogae
   render(myleads)
}


function render(leads){
    let str=""
for(let i=0;i<leads.length;i++){
   str+= `<li ><a href='${leads[i]}'>${leads[i]} </a> </li>`
// let el=document.createElement("li")
// el.textContent=myleads[i]
// ulEl.append(el)
   }

ulEl.innerHTML=str
}


delEl.addEventListener("dblclick",function(){
   localStorage.clear();
   myleads=[]
   render(myleads)
})
btnEl.addEventListener("click",function()
{
   myleads.push(inputEl.value);
   inputEl.value=""
   localStorage.setItem("myleads",JSON.stringify(myleads));
   render(myleads);
})
