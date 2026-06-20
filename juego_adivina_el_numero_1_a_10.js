let numeroSecreto = Math.floor(Math.random() * 10) +1
let intentos=3;

document.getElementById("boton").addEventListener("click", function(){
    let intento = parseInt(document.getElementById("entrada").value)
    let mensaje = document.getElementById("mensaje")

    if(intento === numeroSecreto){
        mensaje.textContent="🎉 Correcto: El munero era" + numeroSecreto
    
    }else{
        intentos--;
        if( intentos > 0){
            if(intento < numeroSecreto){
                mensaje.textContent ="❌ Fallaste el numero el numero secreto ES MAS GRANDE Te quedan"+ intentos + "intentos";
        }else{
            mensaje.textContent ="❌ Fallaste el numero el numero secreto ES MAS PEQUEÑO Te quedan"+ intentos + "intentos" ;
        }
     }else{
        mensaje.textContent ="😢 Se acabaron los intentos. El numero secreto era" + numeroSecreto
        }
    }
});
