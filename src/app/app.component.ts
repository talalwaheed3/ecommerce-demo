import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent{
  title = 'ecommerce-demo';
  constructor(private router: Router){
    this.router.events.subscribe(event => {
      if(event instanceof NavigationEnd){
        if (event.url.includes('login') || event.url.includes('sign-up')){
          document.body.classList.add('auth-body')
        } else {
          document.body.classList.remove('auth-body')
        }
      }
    });

    
  }

}
