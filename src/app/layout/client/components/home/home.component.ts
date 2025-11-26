import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { CartService } from "src/app/core/service/cart.service";
import { IProduct } from "src/app/shared/interfaces/product.interface";

@Component({
  selector: 'app-client-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit{

  products!: IProduct[];
  url: string = 'http://localhost:3000';

  categories = ['Accessories', 'Electronics', 'Clothing', 'Fitness', 'Health'];

  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit() {
    this.getAllProducts();
    if(!this.cartService.isProductCartSubscribed){
      this.cartService.OnSubscribeToCart();
    }
  }

  onAddtoCart(product: IProduct){
    // console.log("this.cartService.isProductCartSubscribed is:", this.cartService.isProductCartSubscribed);
    // if(!this.cartService.isProductCartSubscribed){
    //   console.log('here subscribing subject')
    //   this.cartService.OnSubscribeToCart();
    //   this.cartService.isProductCartSubscribed = true;
    // }
    const check = this.checkForAvailability(product);
    if (check) {
      console.log('in onAddtoCart, product is:', product)
      this.cartService.OnAddToCart(product);
    }else {
      alert(`Maximum quantity reached, We don't have more available quantity for the product name: ${product.title}`)
    }
  }

  checkForAvailability(prd: IProduct){
    const item = localStorage.getItem('cartProducts');
    const localProducts = item ? JSON.parse(item): []
    const product = localProducts.find((p: { id: string; cartQuantity: number }) => p.id === prd._id)
    console.log('product is:', product)
    if(product){
      return prd.quantity as number > product.cartQuantity;
    }
    return true;
  }

  getAllProducts() {
    this.http
      .get<IProduct[]>(`${this.url}/getAllProducts`, { observe: 'response' })
      .subscribe((res) => {
        this.products = res.body ? res.body : [];
        console.log('products are:', this.products);
      });
  }

  getSeverity(product: IProduct): any {
    switch (product.status) {
      case 'INSTOCK':
        return 'success';

      case 'LOWSTOCK':
        return 'warning';

      case 'OUTOFSTOCK':
        return 'danger';

      default:
        return null;
    }
  }

}
