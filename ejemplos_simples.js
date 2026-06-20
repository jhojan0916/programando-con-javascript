/*Hola mundo
console.log("holamundo")

//Suma de dos numeros
let a=5;
let b=10;
console.log("La suma es" + (a+b))

//Generar un numero alaeatorio entre uno a diez
let nuemeroSecreto=Math.floor(Math.random()*10)+1

//Pedir el numero al usuario
let intento=prompt("Adivina el nuero entre (1 a 10)")

//Coparar
if(parseInt(intento)===nuemeroSecreto){
alert("Correcto el numero es"+ nuemeroSecreto);
}else{
alert("Fallaste el numero era" + nuemeroSecreto)
}

//verificar si un numero es par o impart
function vereficarPartImpart(numero){
if(numero %  2==0){
    console.log(numero+"Numero es par")
}else{
    console.log(numero +"Numero es impar")
}
}
vereficarPartImpart()
*/

//Adivinar el numero con 3 intentos
//Generar el numero aleatoria
let nuemeroSecreto=Math.floor(Math.random() * 10)+1
let intentos =3;
let aciertos = false;

while(intentos >0 && !aciertos){
let intento = prompt("Adivina el numero entre(1 y 10). Te quedan" +intentos + "")
if(parseInt(intento) ===nuemeroSecreto){
    alert("Correcto el numero era " + nuemeroSecreto);
    aciertos=true
}else{
    intentos--;
    if(intentos>0){
        alert("Fallaste intenta de nuevo");
    }else{
    alert("Se acabaron los intentos el numero era" + nuemeroSecreto)
    }
}
}
//Pedir numero al usuario
/*let numero=prompt("ingrese un numero")

//Convertir el valor ingresado en numero
numero= Number(numero)

//Verificar si es numero o par
if(numero % 2===0){
    alert("Numero es par")
}else{
    alert ("El numero es impar")
}*/