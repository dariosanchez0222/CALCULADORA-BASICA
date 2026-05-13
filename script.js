const display = document.getElementById("display");

// Agregar valores
function appendValue(value){
    display.value += value;
}

// Limpiar pantalla
function clearDisplay(){
    display.value = "";
}

// Borrar último carácter
function deleteLast(){
    display.value = display.value.slice(0, -1);
}

// Calcular resultado
function calculate(){

    try{

        let expression = display.value;

        // Convertir porcentajes
        expression = expression.replace(/(\d+)%/g, "($1/100)");

        // Resolver operación
        display.value = eval(expression);

    } catch(error){

        display.value = "Error";
    }
}

// Soporte teclado
document.addEventListener("keydown", function(event){

    const allowedKeys = "0123456789+-*/.%";

    if(allowedKeys.includes(event.key)){
        appendValue(event.key);
    }

    if(event.key === "Enter"){
        calculate();
    }

    if(event.key === "Backspace"){
        deleteLast();
    }

    if(event.key === "Escape"){
        clearDisplay();
    }
});