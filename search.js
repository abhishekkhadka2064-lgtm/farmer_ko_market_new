alert("search.js is connected");
const products = {

    // Meat
    chicken: "meat.html",
    mutton: "meat.html",
    duck: "meat.html",
    pork: "meat.html",
    lamb: "meat.html",
    turkey: "meat.html",

    // Vegetables
    tomato: "vegetables.html",
    cabbage: "vegetables.html",
    carrot: "vegetables.html",
    potato: "vegetables.html",
    onion: "vegetables.html",
    cucumber: "vegetables.html",
    corn: "vegetables.html",
    pumpkin: "vegetables.html",

    // Dairy
    milk: "dairy.html",
    yogurt: "dairy.html",
    paneer: "dairy.html",
    cheese: "dairy.html",

    // Fruits
    apple: "fruits.html",
    mango: "fruits.html",
    orange: "fruits.html",
    banana: "fruits.html",
    guava: "fruits.html",
    grapes: "fruits.html",

    // Pulses
    lentils: "pulses.html",
    beans: "pulses.html",
    chickpeas: "pulses.html",
    "nettle powder": "pulses.html",
    soybean: "pulses.html",
    chana: "pulses.html"
};

function searchProduct(){

    let input = document.getElementById("searchInput").value;

    input = input.trim().toLowerCase();

    if(input==""){
        alert("Please enter a product name.");
        return;
    }

    if(products[input]){

        window.location.href = products[input];

    }
    else{

        alert("Product not found!");

    }

}

document.getElementById("searchInput").addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        searchProduct();

    }

});