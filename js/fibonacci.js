
// Buscamos las id

const input = document.getElementById("uno");
const cajaResultado = document.getElementById("resultado");
  


function mostrarfibonacci(){
// 1. Obtener número input y lo paso a entero
    let nuInput = parseInt(input.value);

// Validación:Si no se ha introducido nada, hay que avisar

if (isNaN(nuInput)) {
        cajaResultado.innerHTML = "Por favor, introduce un número válido.";
        return;
    }
    // 2. Creamos el array con los dos primeros números de la secuencia obligatorios
    let secuencia = [0, 1];

    // 3. El bucle calculará los números restantes.
    // Como ya tenemos 2 números en el array ([0, 1]), empezamos a contar desde la posición 2

      for (let i = 2; i < nuInput; i++) {
        let siguienteNumero = secuencia[i - 1] + secuencia[i - 2];
        secuencia.push(siguienteNumero);
    }


   

    // 4. Mostramos el resultado final. 
    // Usamos .join(", ") para que los números del array salgan bonitos separados por comas
    cajaResultado.innerHTML = `Secuencia: <strong>${secuencia.join(", ")}</strong>`;
}


    



    
   



  

   





