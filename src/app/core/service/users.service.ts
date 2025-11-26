import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { IUser } from "src/app/shared/interfaces/user.interface";

@Injectable({
  providedIn: 'root'
})

export class UserService {
  url: string = 'http://localhost:3000';
  constructor( private fireStore: Firestore, private http: HttpClient) {}

  async createUser(uid: string, email: string, role: string){
    const userDocRef = doc(this.fireStore, `users/${uid}`);
    await setDoc(
      userDocRef, 
      { uid, email, role },
      { merge: true }
    )

  }

  getUserById(userId: number){
    return this.http.get<IUser>(`${this.url}/getUser/${userId}`);
  }

  
}
