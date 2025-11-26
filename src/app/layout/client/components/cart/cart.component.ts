import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { concatMap, from, switchMap, tap } from 'rxjs';
import { CartService } from 'src/app/core/service/cart.service';
import { OrderService } from 'src/app/core/service/order.service';
import { ProductService } from 'src/app/core/service/product.service';
import { IOrder } from 'src/app/shared/interfaces/order.interface';
import { IOrderItem } from 'src/app/shared/interfaces/orderItem.interface';
import { IProduct } from 'src/app/shared/interfaces/product.interface';

@Component({
  selector: 'client-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit {
  productsInCart: any[] = [];
  cartProducts: IProduct[] = [];
  totalBill: number = 0;
  totalCartQuantity: number = 0;
  orderItems: IOrderItem[] = [];
  cartOrder!: IOrder;

  constructor(
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const item = localStorage.getItem('cartProducts');
    this.productsInCart = item ? JSON.parse(item) : [];
    console.log('localStorage productsInCart is:', this.productsInCart);
    this.getProductById();
  }

  getProductById() {
    this.productsInCart.forEach((value) => {
      this.productService.getProductById(value.id).subscribe((res) => {
        // console.log('in getProductById, product is:', res);
        if (res) {
          this.cartProducts.push(res);
          this.totalBill += value.cartQuantity * res.price;
          this.totalCartQuantity += value.cartQuantity;
        }
      });
    });

    // from(this.productsInCart).pipe(
    //   concatMap((product)=> this.productService.getProductById(product.id).pipe(
    //     tap(res =>
    //       this.totalBill += product.cartQuantity * res.price,
    //       this.totalCartQuantity += product.cartQuantity
    //     )
    //   ))
    // ).subscribe({
    //   next: (res) => {
    //     this.cartProducts.push(res);

    //   }
    // })
  }

  calculateTotalBillAndQuantity(productPrice: number, cartQuantity: number) {
    this.totalBill += productPrice;
    this.totalCartQuantity += cartQuantity;
  }

  onIncrementCartCount(productIndex: number, cartQuantity: number) {
    const checkForAvailability =
      (this.cartProducts[productIndex].quantity as number) > cartQuantity + 1;
    if (checkForAvailability) {
      this.productsInCart[productIndex].cartQuantity++;
      this.calculateTotalBillAndQuantity(
        Number(this.cartProducts[productIndex].price),
        this.productsInCart[productIndex].cartQuantity
      );
      localStorage.setItem('cartProducts', JSON.stringify(this.productsInCart));
    } else {
      alert(
        `Maximum quantity reached, We don't have more available quantity for the product name: ${this.cartProducts[productIndex].title}`
      );
    }
  }

  onDecrementCartCount(productIndex: number) {
    this.productsInCart[productIndex].cartQuantity--;
    const check = this.productsInCart[productIndex].cartQuantity === 0;
    this.calculateTotalBillAndQuantity(
      -Number(this.cartProducts[productIndex].price),
      -this.productsInCart[productIndex].cartQuantity
    );
    if (check) {
      this.productsInCart.splice(productIndex, 1);
      console.log('this.productsInCart: ', this.productsInCart);
      this.cartProducts.splice(productIndex, 1);
      this.cartService.cartCount$.next(-1);
    }
    localStorage.setItem('cartProducts', JSON.stringify(this.productsInCart));
  }

  onClickBackToHome() {
    this.router.navigate(['client/home']);
  }

  onCheckout() {
    const userItem = localStorage.getItem('loggedInUser');
    const loggedInUser = userItem ? JSON.parse(userItem) : '';
    this.checkoutUsingRxJS(loggedInUser);
  }

  async checkoutUsingRxJS(user: any) {
    if (user) {
      let orderId = (await this.orderService.getAllOrdersLength()) + 1;

      if (orderId) {
        this.cartOrder = {
          user_id: user.id,
          total_quantity: this.totalCartQuantity,
          total_bill: this.totalBill,
        };

        this.cartProducts.forEach((value, index) => {
          this.orderItems.push({
            productId: value._id,
            total_price: this.productsInCart[index].cartQuantity * value.price,
            quantity: this.productsInCart[index].cartQuantity,
          });
        });

        this.orderService
          .insertOrder(this.cartOrder)
          .pipe(
            switchMap((orderRes) =>
              from(this.orderItems).pipe(
                concatMap((orderItem) =>
                  this.orderService.insertOrderItem({
                    ...orderItem,
                    orderId: orderRes._id,
                  })
                ),
                concatMap((orderItem) =>
                  from(this.cartProducts).pipe(
                    tap(product => {
                      console.log('product is:', product)
                    }),
                    concatMap((product) =>
                      this.productService.updateProductQuantityById({
                        ...product,
                        quantity: product.quantity && orderItem.quantity ? product.quantity - orderItem.quantity : product.quantity,
                      })
                    )
                  )
                )
              )
            )
          )
          .subscribe((data) => {
            console.log('data: ', data);
            this.clearCart();
          });
      }
    }
  }

  clearCart() {
    this.totalBill = this.totalCartQuantity = 0;
    this.cartService.cartCount$.next(-this.cartProducts.length);
    this.cartProducts = this.productsInCart = this.orderItems = [];
    localStorage.removeItem('cartProducts');
    this.cartService.productCart$.next(null);
    this.cartService.productsInCart = [];
  }
}
