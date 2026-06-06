export class Empleado {
    no: number;
    nombre: string;
    apellido: string;
    sexo:string;
    salario: number;

    constructor( no: number, nombre: string, apellido: string, sexo:string, salario: number){
            this.no = no;
            this.nombre = nombre;
            this.apellido = apellido;
            this.sexo = sexo;
            this.salario = salario;
    }
}

