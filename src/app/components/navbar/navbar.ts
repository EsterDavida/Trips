import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Auth } from '../../services/auth'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit { 
  userName: string = '';

  constructor(public authService: Auth, private router: Router) {}

  ngOnInit() {
    this.userName = this.authService.currentUser?.name || 'Guest';
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}