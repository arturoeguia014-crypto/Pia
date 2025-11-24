import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EjemploManualComponent } from './EjemploManual/ejemplomanual.component';
import { EjemploCLIComponent } from './ejemplo-cli/ejemplo-cli.component';
import { ContadorComponent } from './contador/contador.component';
import { EnlaceBoolComponent } from './enlace-bool/enlace-bool.component';
import { EnlacePropiedadesComponent } from './enlace-propiedades/enlace-propiedades.component';
import { VariablesPlantillaComponent } from './variables-plantilla/variables-plantilla.component';
import { DirectivaNgIfComponent } from './directiva-ng-if/directiva-ng-if.component';
import { NgForComponent } from './ng-for/ng-for.component';
import { Padre3Component } from './padre3/padre3.component';
import { Hijo3Component } from './hijo3/hijo3.component';
import { HomeComponent } from './home/home.component';
import { DetailsComponent } from './details/details.component';
import { AdminComponent } from './admin/admin.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
import { EnrutamientoComponent } from './enrutamiento/enrutamiento.component';
import { PIAComponent } from './pia/pia.component';

@NgModule({
  declarations: [
    AppComponent,
    EjemploManualComponent,
    EjemploCLIComponent,
    ContadorComponent,
    EnlaceBoolComponent,
    EnlacePropiedadesComponent,
    VariablesPlantillaComponent,
    DirectivaNgIfComponent,
    NgForComponent,
    Padre3Component,
    Hijo3Component,
    HomeComponent,
    DetailsComponent,
    AdminComponent,
    UserListComponent,
    ProductListComponent,
    EnrutamientoComponent,
    PIAComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
