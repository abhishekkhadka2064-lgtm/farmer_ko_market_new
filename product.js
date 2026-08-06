<script>

function liveSearch(){

let input =
document
.getElementById("searchInput")
.value
.toLowerCase();

let cards =
document
.querySelectorAll(".card");

cards.forEach(card=>{

let item =
card
.dataset
.items
.toLowerCase();

if(
item.includes(input)
||
input===""
){

card.style.display="block";

}
else{

card.style.display="none";

}

});

}

</script>