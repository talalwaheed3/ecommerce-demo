import { Injectable } from '@angular/core';
import { Auth, GoogleAuthProvider } from '@angular/fire/auth';
import { UserService } from './users.service';
import { Router } from '@angular/router';
import { signInWithPopup } from 'firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private auth: Auth,
    private userService: UserService,
    private router: Router
  ) {}

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(this.auth, provider);
    
    const user = result.user;
    if (user) {
      await this.userService.createUser(user.uid, user.email!, 'admin');
    }
    return user;
  }

  getLocalStorageUser() {
    const item = localStorage.getItem('loggedInUser');
    const user = item ? JSON.parse(item) : '';
    return user;
  }

  async logout() {
    this.auth.signOut();
    await localStorage.removeItem('loggedInUser');
    await this.router.navigate(['auth/login']);
  }
}
