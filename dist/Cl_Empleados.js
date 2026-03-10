export default class Cl_empleados {
    constructor(nombre, rango, sueldo) {
        this._nombre = "";
        this._rango = "obr"; // "obr" para obrero, "adm" para administrativo
        this._sueldo = 0;
        this.nombre = nombre;
        this.rango = rango;
        this.sueldo = sueldo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set rango(rango) {
        this._rango = rango;
    }
    get rango() {
        return this._rango;
    }
    set sueldo(sueldo) {
        this._sueldo = +sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
}
