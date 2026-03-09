let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name,price){

cart.push({name,price});

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " added to cart");

}

function loadCart(){

let table=document.getElementById("cartTable");

if(!table) return;

let total=0;

cart.forEach((item,index)=>{

let row=table.insertRow();

row.insertCell(0).innerText=item.name;
row.insertCell(1).innerText="₹"+item.price;

let btn=document.createElement("button");
btn.innerText="Remove";

btn.onclick=function(){

cart.splice(index,1);
localStorage.setItem("cart",JSON.stringify(cart));
location.reload();

}

row.insertCell(2).appendChild(btn);

total+=item.price;

});

let totalBox=document.getElementById("total");

if(totalBox) totalBox.innerText="Total: ₹"+total;

}

function loadBill(){

let table=document.getElementById("billTable");

if(!table) return;

let total=0;

cart.forEach(item=>{

let row=table.insertRow();

row.insertCell(0).innerText=item.name;
row.insertCell(1).innerText="₹"+item.price;

total+=item.price;

});

document.getElementById("billTotal").innerText="Total: ₹"+total;

}