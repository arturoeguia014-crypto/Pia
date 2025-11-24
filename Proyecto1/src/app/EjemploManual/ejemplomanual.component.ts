import { Component } from "@angular/core";
import { Maestro } from "../Maestros";

@Component({
    selector: 'EjemploManual',
    templateUrl: './ejemplomanual.component.html',
    styleUrls:['./ejemplomanual.component.css']
})

export class EjemploManualComponent {
    TituloManual = 'Este componente fue creado de forma manual.'

    persona = {
        nombre: "Arturo",
        edad: 17,
        color: "verde"
    }

    maestro: Maestro = {
        nombre: "Roberto",
        edad: 23,
        materia: "DPWD",
        activo: true,
        img_url: "",
    }
}
