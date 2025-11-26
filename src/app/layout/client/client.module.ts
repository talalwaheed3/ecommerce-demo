import { NgModule } from "@angular/core";
import { ClientRoutingModule } from "./client-routing.module";
import { ClientComponent } from "./client.component";
import { SharedModule } from "src/app/shared/sharedModule";
import { HomeComponent } from "./components/home/home.component";
import { CartComponent } from "./components/cart/cart.component";

@NgModule({
  declarations: [ClientComponent, HomeComponent, CartComponent],
  imports: [SharedModule, ClientRoutingModule]
})
export class ClientModule {}
