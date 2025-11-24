import { Component } from '@angular/core';

@Component({
  selector: 'EnlaceBool',
  templateUrl: './enlace-bool.component.html',
  styleUrl: './enlace-bool.component.css'
})
export class EnlaceBoolComponent {
  clase_actual:string = 'Ninguna';

  deshabilitado:boolean = false;

  grande:boolean = false;
  cursiva:boolean = false;
  subrayado:boolean = false;
}