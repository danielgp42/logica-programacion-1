function ordenarNumeros (){
    let numero1 = prompt("Ingresa el primer numero:");
    let numero2 = prompt("Ingresa el segundo numero:");
    let numero3 = prompt("Ingresa el tercer numero:");

    if (numero1 === numero2 && numero2 === numero3){
        const mensaje ="Los tres numeros son iguales";
        alert(mensaje);
        return;
    }
    
    const numeros = [numero1, numero2, numero3];
     const ordenAscendente = [...numeros].sort((a, b) => a - b);
     const ordenDescendente = [...ordenAscendente].reverse();
    console.log(ordenAscendente);
    console.log(ordenDescendente);
    
    
}

ordenarNumeros();