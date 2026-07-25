//arreglo con las rutas de las imagenes, arreglo de 3 posiciones
const imagen = [
    "img/imagen1.jpg",
    "img/imagen2.jpg",
    "img/imagen3.jpg"
];


// guarda la posicion inicial de la primera imagen que se va a mostrar
let indice =0;

//obtiene del html la etiqueta img que actuara como slider
const slider= document.getElementById("imagenslider")

function cambiarimagen(){
    //sube una posicion para avanzar al siguiente
    indice++;
    //si el indice supera la ultima imagen vuelve a la primera
    if (indice >=imagen.length) {
        indice =0;
    }
    //asigna la nueva ruta de la imagen
    slider.src = imagen [indice];
    

}
setInterval(cambiarimagen, 3000);