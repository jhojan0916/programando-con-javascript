
    let numero = 1;
    const contenedor = document.getElementById("contador");

    function contar() {
      if (numero <= 10) {
        const elemento = document.createElement("div");
        elemento.className = "numero";
        elemento.textContent = numero;
        contenedor.appendChild(elemento);
        numero++;
      } else {
        clearInterval(intervalo); // Detener el contador al llegar a 10
      }
    }

    // Ejecutar la función cada segundo
    const intervalo = setInterval(contar, 1000);
  