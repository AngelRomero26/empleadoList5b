import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-count-empleados',
  templateUrl: './count-empleados.component.html',
  styleUrls: ['./count-empleados.component.css']
})
export class CountEmpleadosComponent implements OnInit {

  @Input() todos: number;
  @Input() masculino: number;
  @Input() femenino: number;
  @Input() lgbt:number;
  @Input() noBinario:number;
  @Output() countRadioButtonChange = new EventEmitter<string>();

  radioButtonSelecionado = 'Todos';

  constructor() { 
    this.todos = 0;
    this.masculino=0;
    this.femenino=0;
    this.lgbt=0;
    this.noBinario=0;
  }

  ngOnInit(): void {
    console.log(this.todos)
  }

  radioChange():void{
    this.countRadioButtonChange.emit(this.radioButtonSelecionado);
  }

}
