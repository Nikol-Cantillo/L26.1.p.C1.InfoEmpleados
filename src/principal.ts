import Cl_empleados from "./Cl_Empleados.js";
import Cl_Empresa from "./Cl_Empresa.js";

const empleado1 : Cl_empleados = new Cl_empleados("Juan", "obr", 100);
const empleado2 : Cl_empleados = new Cl_empleados("Ana", "obr", 120);
const empleado3 : Cl_empleados = new Cl_empleados("Lin", "adm", 200);
const empleado4 : Cl_empleados = new Cl_empleados("Mary", "obr", 50);
const empleado5 : Cl_empleados = new Cl_empleados("Carlos", "adm", 150);
const empresa: Cl_Empresa = new Cl_Empresa();

empresa.procesarEmpleados(empleado1);
empresa.procesarEmpleados(empleado2);
empresa.procesarEmpleados(empleado3);
empresa.procesarEmpleados(empleado4);
empresa.procesarEmpleados(empleado5);

let body = document.getElementById("body");
if (body) body.innerHTML = `<br> Monto Total pagado a los obreros ${empresa.sueldoObreros}
                            <br> Promedio pagado a obreros ${empresa.promedioObreros()}
                            
                            <br> Monto Total pagado a Administrativos ${empresa.sueldoAdministrativo}
                            <br> Promedio pagado a administrativos ${empresa.promedioAdministrativo()}`;