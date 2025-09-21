// Variables
let numeroMáximoPosible = 100;
let numeroSecreto = Math.floor (Math.random ()* numeroMáximoPosible)+ 1;

let numeroUsuario = 0;
let intentos = 1;
//let palabraVeces = "vez";
let máximosIntentos = 6;


while (numeroUsuario != numeroSecreto) {
    numeroUsuario = parseInt(prompt(`Me indicas un número por favor entre 1 y ${numeroMáximoPosible}`));



    console.log(typeof (numeroUsuario));

    if (numeroUsuario == numeroSecreto) {
        // Acertamos, fue verdadera la condición
        alert(`Acertaste, el número es: ${numeroUsuario}; Lo hiciste en ${intentos} ${intentos == 1 ? "vez": "veces"}`);
    } else {
        if (numeroUsuario > numeroSecreto) {
            alert("El número secreto es menor");
        } else {
            alert("El número secreto es mayor");
        }

        intentos

        //intentos = intentos + 1;
        //intentos+= 1;
intentos ++;
        //palabraVeces = "veces";


        if (intentos > máximosIntentos) {
            alert(`Llegaste al número máximo de ${máximosIntentos} intentos`);
            break;
        }
    }
}






