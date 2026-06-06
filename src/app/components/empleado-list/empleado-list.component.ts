import { Component, OnInit } from '@angular/core';
import { Empleado } from 'src/app/models/Empleados'

@Component({
  selector: 'app-empleado-list',
  templateUrl: './empleado-list.component.html',
  styleUrls: ['./empleado-list.component.css']
})
export class EmpleadoListComponent implements OnInit {

  listEmpleados: Empleado[] =[
    {no:1, nombre:'mario', apellido:'alvarez', sexo:'Masculino', salario:23434},  
    {no:2, nombre:'Maria', apellido:'perez', sexo:'Femenino', salario:15924},  
    {no:3, nombre:'Alejandro', apellido:'chavez', sexo:'Masculino', salario:23004},  
    {no:4, nombre:'magdalena', apellido:'ortiz', sexo:'Femenino', salario:17570},  
    {no:5, nombre:'federico', apellido:'ochoa', sexo:'Masculino', salario:14060},  
    {no:6, nombre:'rosario', apellido:'hernandez', sexo:'Femenino', salario:17544},  
    {no:7, nombre:'catalina', apellido:'fernandez', sexo:'LGBT', salario:17684},  
    {no:8, nombre:'pedro', apellido:'lopez', sexo:'No Binario', salario:17684},  
    {no:9, nombre:'luis', apellido:'gutierrez', sexo:'No Binario', salario:17684},  

  ];
  radioButtonSelecionado = 'Todos';
  constructor() { }
  ngOnInit(): void {
  }

  obtenerTotalEmpleados(): number{
    return this.listEmpleados.length;
  }

  obtenerTotalFemenino(): number{
    return this.listEmpleados.filter(list => list.sexo === 'Femenino').length  }

  obtenerTotalMasculino(): number{
    return this.listEmpleados.filter(list => list.sexo === 'Masculino').length;
  }

  obtenerTotalLgbt(): number{
    return this.listEmpleados.filter(list => list.sexo === 'LGBT').length;
  }

  obtenerTotalNoBinario(): number{
    return this.listEmpleados.filter(list => list.sexo === 'No Binario').length;
  }
  empleadoCountRadioButtonChange(radioButtonSelec:string):void{
    this.radioButtonSelecionado = radioButtonSelec;
  }
}
