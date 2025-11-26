import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/service/auth.service';
import { CartService } from 'src/app/core/service/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  userData: any;
  idToken: string | null = null;
  cartItemCount: number = 0;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.getTokenAndUserProfileData();
    const item = localStorage.getItem('cartProducts');
    const parsedItem = item ? JSON.parse(item).length : 0;
    this.cartItemCount = parsedItem;

    this.cartService.cartCount$.subscribe(count => {
      console.log('here in ngOnInit of NavbarComponent')
      if(count < 0)
        this.cartItemCount += count;
      else this.cartItemCount = count;
    })
  }

  async getTokenAndUserProfileData() {
    const isUser = this.authService.getLocalStorageUser();
    if (isUser) {
      this.userData = {
        name: isUser.name,
        email: isUser.email,
        photoUrl: isUser.photoUrl,
        role: isUser.role,
      };
      this.idToken = isUser.token;
    }
  }

  onLogout() {
    this.authService.logout();
  }

  onNavigateToCart() {
    this.router.navigate(['client/cart']);
  }
}
