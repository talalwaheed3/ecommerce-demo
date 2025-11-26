import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { SharedModule } from './shared/sharedModule';

const firebaseConfig = {
  apiKey: "AIzaSyDgMmGTlV8MJXw34WhHtwoJ2pAz5CwLuk8",
  authDomain: "angular-firebase-app-5853a.firebaseapp.com",
  projectId: "angular-firebase-app-5853a",
  // storageBucket: "angular-firebase-app-5853a.firebasestorage.app",
  storageBucket: "angular-firebase-app-5853a.appspot.com",
  messagingSenderId: "272620026379",
  appId: "1:272620026379:web:dd54532959100c308a650e"
};

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    SharedModule,
    provideFirebaseApp(()=> initializeApp(firebaseConfig)),
    provideAuth(()=> getAuth()),
    provideFirestore(() => getFirestore())
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
