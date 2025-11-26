import { NgModule } from '@angular/core';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.module';
import { SideBarComponent } from './components/dashboard/sidebar/sidebar.component';
import { SharedModule } from 'src/app/shared/sharedModule';
import { ProductComponent } from './components/dashboard/main/products/product.component';
import { UserComponent } from './components/dashboard/main/orders/order.component';

@NgModule({
  declarations: [
    AdminComponent,
    SideBarComponent,
    ProductComponent,
    UserComponent,
  ],
  imports: [SharedModule, AdminRoutingModule],
  providers: [],
})
export class AdminModule {}
