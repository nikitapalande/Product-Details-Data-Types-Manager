let productName="Wireless Neckband Headphones";
let productBrand="Noise";
let productDescription="High-quality Bluetooth earphones with long battery life.";
let productPrice=1499;
let productStock=45;


let inStock= productStock > 0 ? true : false;

let availableColors=["Black","Blue","Red"];
let availableSizes=["Standard"];

let productSpecs={
    weight:"180g",
    material:"ABS Plastic",
    model:"NXB-500",
    battery:"15 hours playback"
};

let stockLabel=document.getElementById("stockStatus");

if(inStock){
    stockLabel.innerHTML=`<span class="labelStock inStock">In Stock</span>`
}else{
    stockLabel.innerHTML=`<span class="labelStock outStock">Out Of Stock</span>`
}


let colorOutput="";
for(let c of availableColors){
    colorOutput+=`<span>${c}</span>`
}
document.getElementById("pColors").innerHTML=colorOutput;

let sizeOutput="";
for(let s of availableSizes){
    sizeOutput+=`<span>${s}</span>`
}
document.getElementById("pSizes").innerHTML=sizeOutput;

let specOutput="";
for(let key in productSpecs){
    specOutput+=`<p><strong>${key}:</strong>${productSpecs[key]}</p>`;
}

document.getElementById("pSpec").innerHTML=specOutput;

document.getElementById("pName").textContent=productName;
document.getElementById("pBrand").textContent=productBrand;
document.getElementById("pDescription").textContent=productDescription;
document.getElementById("pPrice").textContent=productPrice;