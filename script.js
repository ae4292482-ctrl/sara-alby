/* COUNTERS */

window.onload = function(){

const now = new Date();

function days(date){

return Math.floor(
(now - new Date(date))
/
(1000 * 60 * 60 * 24)
);

}

document.getElementById("d1").innerHTML =
days("2026-04-22");

document.getElementById("d2").innerHTML =
days("2026-04-28");

document.getElementById("d3").innerHTML =
days("2026-04-22");

}

/* LOGIN */

function login(){

const pass =
document.getElementById("pass").value.trim();

if(pass === "soso"){

document.getElementById("login").style.display = "none";

document.getElementById("page1").style.display = "flex";

}else{

alert("الباسورد غلط ❤️");

}

}

/* PAGES */

function showPage(page){

for(let i = 1; i <= 5; i++){

document.getElementById("page" + i).style.display = "none";

}

document.getElementById("page" + page).style.display = "flex";

}