import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService} from '../../services/trip';
import { Auth } from '../../services/auth';
import { Trip } from '../../models';
import { CommonModule, Location } from '@angular/common'; // הוספתי Location לחזרה אחורה
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trip-details',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css',
})
export class TripDetails implements OnInit {

  trip = signal<any>(null);
  numPeople = signal<number>(1);
  bookingsCount = signal<number>(0);
  isUserRegistered = signal<boolean>(false);
  isAdmin = signal<boolean>(false);
  currentBookingId = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private tripService: TripService,
    private authService: Auth,
    private router: Router,
    private location: Location 
  ) {}

  ngOnInit() {
    this.isAdmin.set(this.authService.currentUser?.isAdmin || false);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTripDetails(id);
    }
  }

  loadTripDetails(id: string) {
    this.tripService.getTripById(id).subscribe((t: any) => this.trip.set(t));
    
    this.tripService.getBookingsByTripId(id).subscribe((bookings: any) => {
      const total = bookings.reduce((sum: number, b: any) => sum + b.people, 0);
      this.bookingsCount.set(total);
      
      const userBooking = bookings.find((b: any) => b.userId === this.authService.currentUser?.id);
      if (userBooking) {
        this.isUserRegistered.set(true);
        this.currentBookingId.set(userBooking.id);
      }
    });
  }
  


  goBack() {
    this.location.back();
  }

  bookTrip() {
    const currentTrip = this.trip();
    if (currentTrip && this.authService.currentUser) {
      const newBooking = {
        tripId: currentTrip.id,
        userId: this.authService.currentUser.id,
        people: this.numPeople()
      };

      this.tripService.createBooking(newBooking).subscribe(() => {
        // מעדכן את מספר הנרשמים
        this.bookingsCount.update(count => count + this.numPeople());
        this.isUserRegistered.set(true);
        alert('נרשמת בהצלחה לטיול!');
      });
    }
  }

  
  cancelBooking() {
    const bookingId = this.currentBookingId();
    const currentTrip = this.trip();
    if (bookingId && currentTrip && confirm('האם אתה בטוח שברצונך לבטל את ההרשמה?')) {
      // קודם מחיקה, שומרים את מספר האנשים
      this.tripService.getBookingsByTripId(currentTrip.id).subscribe((bookings: any) => {
        const myBooking = bookings.find((b: any) => b.id === bookingId);
        const peopleToRemove = myBooking ? myBooking.people : 0;
        
        this.tripService.deleteBooking(bookingId).subscribe(() => {
          // מעדכן את מספר הנרשמים
          this.bookingsCount.update(count => count - peopleToRemove);
          this.isUserRegistered.set(false);
          this.currentBookingId.set(null);
          alert('ההרשמה בוטלה בהצלחה');
        });
      });
    }
  }
}