let countEl=document.getElementById("count-el");
let saveEl=document.getElementById("par-el")
saveEl.innerText="Previous Entries:"
let count=0
countEl.textContent=count
function incrementCount(){
 count++;
 countEl.textContent=count;

}
function savEntry(){
  
    saveEl.textContent+=" - "+count
    countEl.textContent=0

}