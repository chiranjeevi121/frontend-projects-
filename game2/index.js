let player={
    name: "Chiru",
    credits: 80
}

let cards=[]
let sum=0
let isAlive=false
 let hasBlackJack=false
 let message=""
let cardEl=document.getElementById("card-el");
let sumEl=document.getElementById("sum-el");
let resEl=document.getElementById("res-el");
let playerEl=document.getElementById("player-el");
playerEl.textContent=player.name+" : $ "+player.credits

function render(){
    let str=""
    cardEl.textContent="cards : "
    for(let i=0;i<cards.length;i++){
     str+=cards[i]+" "
    }
    cardEl.textContent+=str
    sumEl.textContent="Sum: " + sum

    if(sum==21){
       message="You got black jack"
       hasBlackJack=true
    }

    else if(sum>21){
       message="You are out of game "
        isAlive=false
    }
    else{
        message="do you want pick another card ?"

    }
    resEl.textContent=message

}
function startGame(){
    isAlive=true
    let firstcard=random()
    let secondcard=random()
    sum=firstcard+secondcard
    cards=[firstcard,secondcard]
    render()
    
}
function newCard(){
    if(isAlive&&!hasBlackJack){
let val2=random();
sum+=val2;
cards.push(val2);
render()
    }
}


function random(){
    let num= Math.floor(Math.random()*13)+1;
    if(num==11) return 1;
    else if(num>10) return 10;
    return num
}