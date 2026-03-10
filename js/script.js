window.onload=function(){

Swal.fire({
title:"El castillo secreto",
html:`
<img src="img/llave.png" width="120"><br><br>
La puerta del castillo está cerrada con una cerradura mágica.<br>
Solo los aventureros más inteligentes pueden descubrir el número secreto.<br><br>

El número está entre <b>1 y 100</b>.<br>
Tienes <b>10 intentos</b> antes de que la puerta se cierre.
`,
confirmButtonText:"Comenzar aventura",
background:"#ffabcd",
color:"#6b1342",
confirmButtonColor:"#d63384"
});

}


// generar numero aleatorio
let numeroMagico=Math.floor(Math.random()*100)+1;

// contador de intentos
let intento=1;

// lista de numeros intentados
let intentosPrevios=[];


// funcion para verificar numero
function verificarNum(){

let valorInput=document.getElementById("numUsuario").value;
let mensaje=document.getElementById("msg");

// validar si no ingresó nada
if(valorInput===""){
mensaje.textContent="Debes ingresar un número válido";
return;
}

let numeroUsuario=parseInt(valorInput);

// validar si no es número
if(isNaN(numeroUsuario)){
mensaje.textContent="Debes ingresar un número válido";
return;
}

// validar rango
if(numeroUsuario<1||numeroUsuario>100){
mensaje.textContent="Ingresa un número entre 1 y 100";
return;
}

// verificar si el número ya fue usado
if(intentosPrevios.includes(numeroUsuario)){
mensaje.textContent="Ya intentaste ese número. Prueba otro.";
return;
}

// guardar intento
intentosPrevios.push(numeroUsuario);

// guardar intento en historial
let historial=document.getElementById("historial");
let item=document.createElement("li");

if(numeroUsuario<numeroMagico){
item.textContent=numeroUsuario+" (mayor)";
}
else if(numeroUsuario>numeroMagico){
item.textContent=numeroUsuario+" (menor)";
}
else{
item.textContent=numeroUsuario+" (correcto)";
}

historial.appendChild(item);


// verificar resultado
if(numeroUsuario===numeroMagico){

document.body.style.background="linear-gradient(135deg,#ff7eb3,#ff9bd2,#ffcce2);";


confetti({
particleCount:200,
spread:120,
origin:{y:0.6},
colors:["#ff5aa4","#ff9bd2","#ffcce2","#d63384"]
});

Swal.fire({
title:"Esooo, que top. ¡El castillo se ha abierto!",
html:'<img src="img/fin.jpg" width="120"><br><br>Descubriste el número secreto del castillo.',
confirmButtonText:"Jugar nuevamente",
cancelButtonText:"Ver historial",
showCancelButton:true,
background:"#ffabcd",
color:"#6b1342",
confirmButtonColor:"#d63384",
cancelButtonColor:"#6b1342"
}).then((resultado)=>{

if(resultado.isConfirmed){
reiniciarJuego();
}else{
terminarJuego();
}

});

bloquearJuego();
return;

}


// si se acaban los intentos
if(intento===10){

Swal.fire({
title:"La puerta del castillo se cerró...",
html:'<img src="img/candado.jpg" width="120"><br><br>El número secreto del castillo era '+numeroMagico,
icon:"error",
confirmButtonText:"Intentar otra vez",
cancelButtonText:"Ver historial",
showCancelButton:true,
background:"#ffabcd",
color:"#6b1342",
confirmButtonColor:"#d63384",
cancelButtonColor:"#6b1342"
}).then((resultado)=>{

if(resultado.isConfirmed){
reiniciarJuego();
}else{
terminarJuego();
}

});

bloquearJuego();
return;

}


// pistas
if(numeroUsuario<numeroMagico){
mensaje.textContent="El número mágico es MAYOR";
}else{
mensaje.textContent="El número mágico es MENOR";
}

document.querySelector(".contenedor").style.animation="sacudir 0.3s";

setTimeout(()=>{
document.querySelector(".contenedor").style.animation="flotar 3s ease-in-out infinite";
},100);

// aumentar intento
intento++;
document.getElementById("contador").textContent=intento;
document.getElementById("barraIntentos").value=intento;

document.getElementById("numUsuario").value="";

if(intento>=7){
document.getElementById("barraIntentos").style.accentColor="#ff4d6d";
}

}


function bloquearJuego(){

document.getElementById("numUsuario").disabled=true;
document.querySelector("button").disabled=true;

}


// terminar juego
function terminarJuego(){

bloquearJuego();
document.getElementById("reiniciar").style.display="inline";

}


// reiniciar juego
function reiniciarJuego(){
document.body.style.background="linear-gradient(135deg,#ff7eb3,#ff9bd2,#ffcce2);";

numeroMagico=Math.floor(Math.random()*100)+1;
intento=1;
intentosPrevios=[];

document.getElementById("contador").textContent="1";
document.getElementById("barraIntentos").value=1;


document.getElementById("historial").innerHTML="";
document.getElementById("msg").textContent="";

document.getElementById("numUsuario").disabled=false;
document.querySelector("button").disabled=false;

document.getElementById("numUsuario").value="";

document.getElementById("reiniciar").style.display="none";

document.getElementById("numUsuario").focus();

}



// permitir ENTER
document.getElementById("numUsuario").addEventListener("keypress",function(e){
if(e.key==="Enter"){
verificarNum();
}
});