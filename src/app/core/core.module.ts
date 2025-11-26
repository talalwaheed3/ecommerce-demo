import { NgModule } from "@angular/core";
import { LoginComponent } from "./components/login/login.component";
import { SignUpComponent } from "./components/sign-up/sign-up.component";
import { SharedModule } from "../shared/sharedModule";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CoreComponent } from "./core.component";
import { CoreRoutingModule } from "./core-routing.module";

@NgModule({
  declarations: [LoginComponent, SignUpComponent, CoreComponent],
  imports: [SharedModule, ReactiveFormsModule, FormsModule, CoreRoutingModule],
  providers: []
})

export class CoreModule {}
