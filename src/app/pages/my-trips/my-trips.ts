import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TripService } from '../../services/trip';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-my-trips',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-trips.html',
  styleUrl: './my-trips.css',
})
export class MyTrips implements OnInit {
  myTrips = signal<any[]>([]);

  constructor(
    private tripService: TripService,
    private authService: Auth
  ) {}

  ngOnInit() {
    this.loadMyTrips();
  }

  loadMyTrips() {
    const userId = this.authService.currentUser?.id;
    if (userId) {
      // קבלת כל ההזמנות של המשתמש
      this.tripService.getBookingsByUserId(userId).subscribe((bookings: any[]) => {
        // עבור כל הזמנה, נביא את פרטי הטיול
        const tripIds = bookings.map(b => b.tripId);
        this.tripService.getTrips().subscribe((allTrips: any[]) => {
          this.myTrips.set(allTrips.filter(trip => tripIds.includes(trip.id)));
        });
      });
    }
  }
}
