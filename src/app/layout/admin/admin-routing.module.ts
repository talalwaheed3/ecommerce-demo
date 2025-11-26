import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { UserComponent } from './components/dashboard/main/orders/order.component';
import { ProductComponent } from './components/dashboard/main/products/product.component';
import { authAdminGuard } from 'src/app/core/guard/canAdminActivate.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    canActivate: [authAdminGuard],
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { path: 'users', component: UserComponent },
      { path: 'products', component: ProductComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
