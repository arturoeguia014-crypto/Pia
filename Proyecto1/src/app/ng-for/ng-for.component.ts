import { Component } from '@angular/core';
import { Maestro } from '../Maestros';

@Component({
  selector: 'ngFor',
  templateUrl: './ng-for.component.html',
  styleUrl: './ng-for.component.css'
})
export class NgForComponent {
  ListaMaestros:Maestro[]=
  [
    {nombre: "Juan Zárate", edad: 30, materia: "POO", activo: true, img_url: "https://picsum.photos/id/447/900"},
    {nombre: "Mauricio Perez", edad: 29, materia: "Redes", activo: true, img_url: "https://picsum.photos/id/338/900"},
    {nombre: "JOrge González", edad: 35, materia: "Angular", activo: true, img_url: "https://picsum.photos/id/1/900"},
    {nombre: "Susana Ambriz", edad: 42, materia: "Visual", activo: true, img_url: "https://picsum.photos/id/64/900"},
    {nombre: "Diego Lopez", edad: 25, materia: "C#", activo: true, img_url: "https://picsum.photos/id/117/900"}
  ]
}
