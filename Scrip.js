// JAVASCRIPT FINAL EVALUATION

// 1. Obtener el number input con id "numberInput".
// 1. Obtener el text input con id "textInput".
// 2. Obtener los 5 botones.
// 3. Obtener el contenedor "output".
// 4. Asignar evento click a cada botón. Nota: Puedes esperar al final a construir las funciones
// 5. Crear 5 funciones.

// ----------------------------------------------------
// FUNCTION 1: showOddNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input.
// - Usar un ciclo for desde 1 hasta el número.
// - Mostrar SOLO números impares usando if.
// - Crear un div por cada número.
// - Agregar al contenedor.
let inpuTnumber = document.getElementById("numberInput");
let InputText = document.getElementById ("textInput");
let container = document.getElementById("output")


let Button1 = document.getElementById("btn1");
let Button2 = document.getElementById("btn2");
let Button3 = document.getElementById("btn3");
let Button4 = document.getElementById("btn3");
let Button5 = document.getElementById("btn5");

Button1.onclick = showOddNumbers;
Button2.onclick = checkLanguage;
Button3.onclick = calculateFactorial;
Button4.onclick = reverseNumbers;
Button5.onclick = showMultiples;

function showOddNumbers () {
    container.textContent = "";
    let div = document.createElement("div");
    let userIput = inpuTnumber.value;
    
    for (let i = 1; i < userIput ; i++) {
        let userIput = i % 2;
        if (i !== 0) {
            container.appendChild("div");
            


        } else {
            
        }
    }

    
}


    
}

// ----------------------------------------------------
// FUNCTION 2: checkLanguage (IF - ELSE IF)
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el texto del input.

// - Usar if / else if para comparar:
//
//   si el texto es "javascript"
//        mostrar: "Great choice! JavaScript is powerful!"
//
//   de lo contrario si el texto es "python"
//        mostrar: "Nice! Python is very popular!"
//
//   de lo contrario si es "PHP"
//        mostrar: "PHP is strong for backend!"
//
//   else
//        mostrar: "Language not recognized."
//
// - Mostrar el mensaje directo en el contenedor.
function checkLanguage() {
    let userIput2 = InputText.value;
    if (userIput2 ==="javaScrip") {
        container.appendChild("div");
        container.textContent = "Great choice! JavaScript is powerful!";
    }else { if (userIput2 === "python")
        container.textContent = "Python is very popular!";
        
    }else{ if (userIput2 === "PHP")
        container.textContent = "PHP is strong for backend";

    }else{
            container.textContent ="Language not recognized";
    }

    
}

// ----------------------------------------------------
// FUNCTION 3: calculateFactorial
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del Number input.

// - Crear i = 1.
// - Crear result = 1.
// - Usar while mientras i <= valor del input.
// - Multiplicar result *= i.
// - Incrementar i en 1.
// - Mostrar resultado final en el contenedor.

// ----------------------------------------------------
// FUNCTION 4: reverseNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input .

// - Usar un for descendente desde el número hasta 1.
// - Crear div por cada número.
// - Agregar al contenedor.


// ----------------------------------------------------
// FUNCTION 5: showMultiples
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el número del input.
// - Usar un ciclo for desde 1 hasta el número ingresado.
// - Mostrar SOLO los múltiplos de 3. Hint: usar IF y operador Modulo .
// - Crear un div por cada número.
// - Agregar el div al contenedor.