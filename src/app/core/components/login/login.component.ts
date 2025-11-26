import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IUser } from 'src/app/shared/interfaces/user.interface';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  url: string = 'http://localhost:3000/user';
  value: string = '';
  users!: IUser[];
  idToken: string | null = null;
  userData: any;
  isLoginUsingEmailAndPassword: boolean = false;
  loginPanel: string = '';
  selectLoginMethodPanel: string = 'active';

  user = {
    email: '',
    password: '',
  };

  constructor(
    private router: Router,
    private http: HttpClient,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {
    return this.http
      .get<{status: string, message: string, users: IUser[]}>(`${this.url}/getAllUsers`, { observe: "response" })
      .subscribe((res) => {
        this.users = res.body?.users || []
        console.log('res.body is:', this.users);
      });
  }

  onLoginSubmit() {
    console.log('users are:', this.users)
    let valueUser = this.users.find(
      (u) => u.email === this.user.email && u.password === this.user.password
    );

    if (valueUser) {
      alert('Logged in Successfully!');
      console.log('valueUser is:', valueUser)
      localStorage.setItem('loggedInUser', JSON.stringify(valueUser));
      this.router.navigate(['client'])
    } else {
      alert('Wrong email or password');
    }
  }

  async googleLogin() {
    const user = await this.authService.loginWithGoogle();
    console.log('user from google is:', user);
    this.userData = {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoUrl: user.photoURL,
      auth_token: await user.getIdToken(),
      role: user.email === 'talalwaheed3@gmail.com' ? 'admin' : 'client',
    };

    await localStorage.setItem('loggedInUser', JSON.stringify(this.userData));
    await this.router.navigate([this.userData.role]);
  }
}
