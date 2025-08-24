// Uso de condicionales para determinar el acceso basado en la edad
// Ejemplo de condicionales en JavaScript

let edad = 17;
let acceso = '';

if (edad < 16) {
    acceso = 'prohibido';

} else if (edad >= 16 && edad <= 18) {
    acceso = 'permitido sólo acompañado con un mayor';

} else {
    acceso = 'permitido';

}

console.log(acceso);
