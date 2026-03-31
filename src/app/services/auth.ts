import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  currentUser: any = null;
  private apiUrl = 'http://localhost:3000/users'; 

  constructor(private http: HttpClient) {
   
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }

  login(username: string, password: string): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl)
      .pipe(
        tap(users => {
          const foundUser = users.find(u => u.name === username && u.password === password);
          if (foundUser) {
            this.currentUser = foundUser;
            localStorage.setItem('user', JSON.stringify(this.currentUser));
          }
        })
      );
  }

  register(username: string, password: string): Observable<any> {
    const newUser = { name: username, email: `${username}@example.com`, password, isAdmin: false };
    return this.http.post<any>(this.apiUrl, newUser)
      .pipe(
        tap(user => {
          this.currentUser = user;
          localStorage.setItem('user', JSON.stringify(this.currentUser));
        })
      );
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('user');
  }
}