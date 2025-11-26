import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IUser } from 'src/app/shared/interfaces/user.interface';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent implements OnInit {
  users: IUser[] = [];
  value = '';
  user!: FormGroup;

  constructor(private router: Router, private fb: FormBuilder) {
    this.user = fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      pass: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      gender: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    const E_Users = localStorage.getItem('E-Users');
    const parsedUsers = E_Users ? JSON.parse(E_Users) : null;
    this.users = parsedUsers ? parsedUsers : [];
  }

  inputValidation(el: any){
    return this.user.get(el)?.invalid && this.user.get(el)?.touched
  }
  
  get pass() {
    return this.user.get('password')?.value;
  }

  get confirmPass() {
    return this.user.get('confirmPassword')?.value;
  }

  onSignUpSubmit() {
    console.log('user is:', this.user.value)
    // this.users.push({ id: this.users.length + 1, ...this.user.value });
    // localStorage.removeItem('E-Users');
    // localStorage.setItem('E-Users', JSON.stringify(this.users));
    
    this.user.reset();
    this.navigate();
  }

  navigate() {
    this.router.navigate(['auth/login']);
  }
}
