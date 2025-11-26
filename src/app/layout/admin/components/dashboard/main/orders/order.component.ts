import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/core/service/users.service';
import { concatMap, from, map, mergeMap, tap } from 'rxjs';
import { OrderService } from 'src/app/core/service/order.service';
import { IOrder } from 'src/app/shared/interfaces/order.interface';
import { IOrderItem } from 'src/app/shared/interfaces/orderItem.interface';
import { IUser } from 'src/app/shared/interfaces/user.interface';
import { ProductService } from 'src/app/core/service/product.service';
@Component({
  selector: 'app-user-dashboard',
  templateUrl: './order.component.html',
})
export class UserComponent implements OnInit {
  orders: IOrder[] = [];
  orderItems: IOrderItem[] = [];
  userByOrder: IUser[] = [];
  totalOrder: number = 0;
  orderDetails: any[] = [];

  constructor(
    private orderService: OrderService,
    private userService: UserService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.getOrderDataToDisplay();
    this.getTotalOrdersCount();
  }

  async getTotalOrdersCount() {
    this.totalOrder = await this.orderService.getAllOrdersLength();
    console.log('totalOrder is:', this.totalOrder);
  }

  getOrderDataToDisplay() {
    // this.orderService
    //   .getAllOrders()
    //   .pipe(
    //     mergeMap((orderRes) =>
    //       from(orderRes.body ? orderRes.body : '').pipe(
    //         concatMap((order: any) =>
    //           this.userService.getUserById(order.userId).pipe(
    //             concatMap((user: any) =>
    //               this.orderService.getOrderItemsByOrderId(order.id).pipe(
    //                 concatMap((orderItems: any) => from(orderItems).pipe(
    //                   concatMap((orderItem: any) => this.productService.getProductById(orderItem.productId).pipe(
    //                     map((product) => {
    //                     return {
    //                       ...order,
    //                       orderItem,
    //                       userName: user.name,
    //                       product
    //                     };
    //                 })
    //                 ))
    //                 ))

    //               )
    //             )
    //           )
    //         )
    //       )
    //     )
    //   )
    //   .subscribe({
    //     next: (res) => {
    //       // console.log('res: ', res);
    //       this.orderDetails.push(res);
    //       // console.log('orderDetails is:', this.orderDetails)
    //     },
    //   });
    this.orderService.getAllOrders().subscribe((res) => {
      this.orderDetails = res.body?.orders || [];
      console.log('orderDetails is:', this.orderDetails)
      this.orders =
        res.body?.orders.map((order) => {
          return {
            _id: order._id,
            userId: order.user_id,
            total_quantity: order.total_quantity,
            total_bill: order.total_bill,
          };
        }) || [];
      this.orderItems = res.body?.orders.map((orderItem) => {
        return orderItem.orderItem
      }) || [];
      console.log('res.body?.orders || [] is:', res.body?.orders || []);
      console.log('orders are:', this.orders);
      console.log('orderItems are:', this.orderItems);
    });
  }

  getSeverity(status: string) {
    switch (status) {
      case 'INSTOCK':
        return 'success';
      case 'LOWSTOCK':
        return 'warning';
      case 'OUTOFSTOCK':
        return 'danger';
      default:
        return;
    }
  }
}
