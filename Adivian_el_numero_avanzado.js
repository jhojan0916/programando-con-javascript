let nivel = 1;
let maxNumero = 10;
let numeroSecreto = Math.floor(Math.random() * maxNumero) +1;
let intentos = 3;
let puntaje = 0;

function reiniciarNivel(){
    numeroSecreto = Math.floor(Math.random()* maxNumero) + 1;
    intentos = 3;
    puntaje = 0;
    document.getElementById("mensaje").textContent ="";
    document.getElementById("entrada").value ="";
}
document.getElementById("boton").addEventListener("click", function(){
    let intento =parseInt(document.getElementById("entrada").value);
    let mensaje = document.getElementById("mensaje");

    if(intento === numeroSecreto){
        puntaje +=10;
        mensaje.textContent = "🎉 ¡Correcto! el numero era"+ numeroSecreto;
        mensaje.style.color = "green";

        //Subir de nivel
        nivel++;
        maxNumero+=5;//Cada nivelaumenta el rango
        document.getElementById("nivel").textContent = "Nivel" + nivel;
        document.getElementById("max").textContent = maxNumero;
        document.getElementById("puntaje").textContent= "Puntaje:" + puntaje

        reiniciarNivel();
        
    }else{
        intentos --;
        if(intentos >0){
            if(intento < numeroSecreto){
                mensaje.textContent ="❌ Fallaste. El número secreto es MÁS GRANDE. Te quedan " + intentos + " intentos.";
            }else{
                 mensaje.textContent = "❌ Fallaste. El número secreto es MÁS PEQUEÑO. Te quedan " + intentos + " intentos.";
            
            }
                mensaje.style.color = "red";
        }else{
            mensaje.textContent = "😢 Se acabaron los intentos. El número era " + numeroSecreto + ". Reiniciando nivel...";
          mensaje.style.color = "red";
          reiniciarNivel();
        }
    }
})