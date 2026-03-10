import Cl_empleados from "./Cl_Empleados.js";

export default class Cl_Empresa{
    private acObreros: number;
    private acAdministrativos: number;
    private contObrerosS: number;
    private contAdminisS: number;

    constructor(){
        this.acObreros = 0;
        this.acAdministrativos = 0;
        this.contObrerosS = 0;
        this.contAdminisS = 0;
    }

    procesarEmpleados (m: Cl_empleados): void{
        if (m.rango === "obr"){
            this.acObreros ++;
            this.contObrerosS += m.sueldo;
        }
        else if (m.rango === "adm"){
            this.acAdministrativos++;
            this.contAdminisS += m.sueldo;
        }
    }
    promedioObreros(): number {
        if (this.acObreros === 0){
            return 0;
        } else {
            return this.contObrerosS / this.acObreros;
        }
    }
    promedioAdministrativo(): number {
        if (this.acAdministrativos === 0){
            return 0;
        } else {
            return this.contAdminisS / this.acAdministrativos;
        }
    }
    get sueldoObreros(): number{
        return this.contObrerosS
    }
    get sueldoAdministrativo(): number{
        return this.contAdminisS
    }

}    