import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { IOrder } from 'src/app/shared/interfaces/order.interface';
import { IOrderItem } from 'src/app/shared/interfaces/orderItem.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  url: string = 'http://localhost:3000/order';

  constructor(private http: HttpClient) {}

  insertOrder(order: IOrder) {
    return this.http.post<IOrder>(`${this.url}/createOrder`, order);
  }

  async getAllOrdersLength(): Promise<number> {
    const orders = await lastValueFrom(this.http.get<IOrder[]>(`${this.url}/getAllOrders`));
    return orders.length
  }

  getAllOrders(){
    return this.http.get<{ status: string, message: string, orders:any[] }>(`${this.url}/getAllOrders`, { observe: "response" });
  }

  getOrderItemsByOrderId(orderId: number){
    return this.http.get<IOrderItem[]>(`${this.url}/OrderItems/?orderId=${orderId}`);
  }

  insertOrderItem(orderItem: IOrderItem){
    console.log('orderItem: ', orderItem);
    return this.http.post<IOrderItem>(`${this.url}/OrderItems`, orderItem);
  }
}
