export default class Cl_empleados {
    private _nombre: string = ""
    private _rango: "obr" | "adm" = "obr" // "obr" para obrero, "adm" para administrativo
    private _sueldo: number = 0

    constructor (nombre: string, rango: "obr" | "adm", sueldo: number){
        this.nombre = nombre;
        this.rango = rango;
        this.sueldo = sueldo;
    }
    
    set nombre(nombre: string){
        this._nombre = nombre;
    }      
    get nombre(): string{
        return this._nombre;
    }
    
    set rango(rango: "obr" | "adm"){
        this._rango = rango;
    }
    get rango(): "obr" | "adm" {        
        return this._rango;
    }
    
    set sueldo(sueldo: number){
        this._sueldo = +sueldo;
    }       
    get sueldo(): number{
        return this._sueldo;
    }  
}