
//declaraciones de variables,capturemos los elementos de ID
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textopuntos = document.getElementById('puntos');
const textovida = document.getElementById('vidas');

//contadores

let puntos = 0;
let vidas = 3;

//definicion de la funcion de movimiento

function mover(){
    //multiplicamos por el ancho y el alto disponible para el azar 
    // sea relativo a la pantalla
    //math.random() genera un numero aleatorio

    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100));
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100));
    //restamos 100 porque nuestro objetivo ocupa 100px 

    //asignamos las coordenadas al estilo del elemento
    objetivo.style.left = x + 'px';
    objetivo.style.top = y + 'px';
}

//bucle de tiempo


if (puntos < 10){
   setInterval(mover,1000)
}else{
    setInterval(mover,700)
}

// contador de puntos

objetivo.addEventListener('click', function(evento){

    //detener la propagacion. sin esto , el click tambien dispararia el 
    //evento del fondo (pantalla) restando una vida

    evento.stopPropagation();

    //contador
    puntos = puntos + 1;

    //actualizamos el nodo de texto en html
    textopuntos.innerText = puntos;

    //llamamos a la funcion mover para que se siga moviendo el objetivo
    mover();
});

//contador de vidas 

pantalla.addEventListener('click', function(){

    vidas = vidas - 1;


    textovida.innerText = vidas;
    
    pantalla.style.backgroundColor = "red";

    setTimeout(() => {
        pantalla.style.backgroundColor = "darkgreen";
     
    }, 200,);

    //condicional de cierre

    if (vidas <= 0){
        alert("¡Perdiste! Tu puntaje fue: " + puntos + " puntos.");
        Location.reload()
    }
});

