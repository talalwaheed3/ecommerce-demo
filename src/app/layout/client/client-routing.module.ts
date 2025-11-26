import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClientComponent } from "./client.component";
import { authClientGuard } from "src/app/core/guard/canClientActivate.guard";
import { HomeComponent } from "./components/home/home.component";
import { CartComponent } from "./components/cart/cart.component";

const routes: Routes = [
  {
    path: '',
    component: ClientComponent,
    canActivate: [authClientGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'cart', component: CartComponent }
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class ClientRoutingModule {}
