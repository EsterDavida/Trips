import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {TripService } from '../../services/trip'; 
import { Auth } from '../../services/auth';     
@Component({
  selector: 'app-all-trips',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], 
  templateUrl: './all-trips.html',
  styleUrl: './all-trips.css'
})
export class AllTrips implements OnInit {
  trips = signal<any[]>([]);
  isAdmin = signal<boolean>(false);
  showAddDialog = signal<boolean>(false);
  showEditDialog = signal<boolean>(false);
  editingTripId = signal<string | null>(null);
  newTrip = signal<any>({
    name: '',
    destination: '',
    startDate: '',
    endDate: '',
    price: 0,
    description: '',
    image: ''
  });


  constructor(private tripService: TripService, private authService: Auth) {}

  ngOnInit() {
    this.isAdmin.set(this.authService.currentUser?.isAdmin || false);
    this.loadTrips();
  }

  loadTrips() {
    this.tripService.getTrips().subscribe((data: any) => {
      this.trips.set(data);
    });
  }

  openAddDialog() {
    this.showAddDialog.set(true);
    this.newTrip.set({
      name: '',
      destination: '',
      startDate: '',
      endDate: '',
      price: 0,
      description: '',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80'
    });
  }

  closeAddDialog() {
    this.showAddDialog.set(false);
  }

  addTrip() {
    const trip = this.newTrip();
    if (trip.name && trip.destination && trip.startDate && trip.endDate && trip.price) {
      this.tripService.addTrip(trip).subscribe(() => {
        this.loadTrips();
        this.closeAddDialog();
      });
    } else {
      alert('יש למלא את כל השדות החובה');
    }
  }

  openEditDialog(trip: any) {
    this.editingTripId.set(trip.id);
    this.newTrip.set({ ...trip });
    this.showEditDialog.set(true);
  }

  closeEditDialog() {
    this.showEditDialog.set(false);
    this.editingTripId.set(null);
  }

  updateTrip() {
    const trip = this.newTrip();
    const tripId = this.editingTripId();
    if (tripId && trip.name && trip.destination && trip.startDate && trip.endDate && trip.price) {
      this.tripService.updateTrip(tripId, trip).subscribe(() => {
        this.loadTrips();
        this.closeEditDialog();
      });
    } else {
      alert('יש למלא את כל השדות החובה');
    }
  }

  deleteTrip(id: string) {
    if (confirm('האם את בטוחה שברצונך למחוק טיול זה?')) {
      this.tripService.deleteTrip(id).subscribe(() => {
        this.trips.update(prev => prev.filter(t => t.id !== id));
      });
    }
  }
}
