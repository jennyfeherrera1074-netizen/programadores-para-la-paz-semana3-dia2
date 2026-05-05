function evaluarInformacion(tieneFuente, estaVerificada) {
  if (tieneFuente === false && estaVerificada === false) {
    return "peligro:sin fuente y sin verificar no compartir"
  } else if (!tieneFuente) {
    return "falta la fuente buscar de donde salio la información "
  } else if (!estaVerificada) {
return "no está verificada. Confirma en otros medios confiables" 
} else {
  return "todo bien tiene fuente y esta verificada comparte con responsabilidad" 
  } 
  } 
const resultado = evaluarInformacion(false, true)
console.log("Evaluación de informacion" ) 
console.log(resultado)
