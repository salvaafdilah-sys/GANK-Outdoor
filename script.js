let totalItem=0;
let totalHarga=0;



setTimeout(function(){

document.getElementById(
"loading"
).style.display="none";

},2000);




function tambah(harga){

totalItem++;

totalHarga+=harga;

document.getElementById(
"jumlah"
).innerHTML=totalItem;

document.getElementById(
"total"
).innerHTML=totalHarga;

}




function scrollProduk(){

document.getElementById(
"produk"
).scrollIntoView(
{
behavior:"smooth"
}
);

}




document.getElementById(
"mode"
).onclick=function(){

document.body.classList.toggle(
"dark"
);

}




document.querySelector(
".booking-form"
).addEventListener(
"submit",

function(e){

e.preventDefault();

document.getElementById(
"popup"
).style.display="flex";

localStorage.setItem(
"totalHarga",
totalHarga
);

}
);




function closePopup(){

document.getElementById(
"popup"
).style.display="none";

}




function loginAdmin(){

let user=
document.getElementById(
"adminuser"
).value;

let pass=
document.getElementById(
"adminpass"
).value;

if(
user=="admin" &&
pass=="123"
){

alert(
"Login Admin Berhasil"
);

}

else{

alert(
"Username / Password Salah"
);

}

}