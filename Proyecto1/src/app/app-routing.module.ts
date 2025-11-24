import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DetailsComponent } from './details/details.component';
import { AdminComponent } from './admin/admin.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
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
import { EnrutamientoComponent } from './enrutamiento/enrutamiento.component';
import { PIAComponent } from './pia/pia.component';


const routes: Routes = [

  { path: '', component: PIAComponent },

{path: 'cli', component: EjemploCLIComponent},
{path: 'manual', component: EjemploManualComponent},
{path: 'contador', component:ContadorComponent},

{path: 'bool', component: EnlaceBoolComponent},
{path: 'propie', component: EnlacePropiedadesComponent},
{path: 'varia', component:VariablesPlantillaComponent},

{path: 'ngif', component: DirectivaNgIfComponent},
{path: 'ngfor', component: NgForComponent},
{path: 'padre', component:Padre3Component},

{path: 'hijo', component: Hijo3Component},

{
    path: 'enru',
    component: EnrutamientoComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'home', component: HomeComponent },
      { path: 'details/:id', component: DetailsComponent },

      {
        path: 'admin',
        component: AdminComponent,
        children: [
          { path: 'users', component: UserListComponent },
          { path: 'products', component: ProductListComponent }
        ]
      }
    
    ]
  }
 


]
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

