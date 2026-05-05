function saludarComunidad(nombreComunidad) {
  const hora = new Date(). getHours
  let saludo= "Buenas"
  if(hora < 12) saludo = "Buenos dias" 
  else if (hora<18) saludo = "Buenas tardes"
  else saludo = "Buenas noches "
  console.log("Hoy seguimos aprendiendo JavaScript paso a paso.")
}

saludarComunidad("Programadores para la Paz")
