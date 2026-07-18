Ocultar subformularios en base a una condicion. 
- Requiere que dentro del formulario exista un campo de texto 
  enlzada a la varible y el nombre dentro del objeto sea de UNA sola palabra

Ejemplo:
initialize - (JavaScript, client)

data.#pageSet[0].Page1.SubFooterSV_SARITA[1]::initialize - (JavaScript, client)

if ( this.SWITCH.rawValue == "5" ) {
	this.presence = "visible";
} else {
    this.presence = "invisible";
}
