import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, Subject } from 'rxjs';
import { IProduct } from 'src/app/shared/interfaces/product.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  productsInCart: any[] = [];
  productCart$: BehaviorSubject<IProduct | null> =
    new BehaviorSubject<IProduct | null>(null);
  isProductCartSubscribed: boolean = false;
  // cartProducts$: BehaviorSubject<IProduct[]> = new BehaviorSubject([] as IProduct[]);
  cartCount$: Subject<number> = new Subject<number>();

  OnSubscribeToCart() {
    if(!this.isProductCartSubscribed){
      this.isProductCartSubscribed = true;
    }
    this.productCart$
      .pipe(filter((product): product is IProduct => product !== null))
      .subscribe((product) => {
        const item = localStorage.getItem('cartProducts');
        this.productsInCart = item ? JSON.parse(item) : [];

        const isProductIndex = this.productsInCart.findIndex(
          (p) => p.id === product._id
        );
        console.log('isProductIndex is:', isProductIndex);
        if (isProductIndex >= 0) {
          this.productsInCart[isProductIndex] = {
            ...this.productsInCart[isProductIndex],
            cartQuantity: this.productsInCart[isProductIndex].cartQuantity + 1,
          };
        } else {
          this.productsInCart.push({
            id: product._id,
            cartQuantity: 1,
          });
        }
        this.cartCount$.next(this.productsInCart.length);
        localStorage.setItem(
          'cartProducts',
          JSON.stringify(this.productsInCart)
        );
      });
  }

  OnAddToCart(product: IProduct) {
    this.productCart$.next(product);
    console.log('here in productCart$.next(product), product is:', product);
  }
}
