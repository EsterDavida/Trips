import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) {}

  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/trips`);
  }

  getTripById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/trips/${id}`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/trips`, trip);
  }

  updateTrip(id: string, trip: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/trips/${id}`, trip);
  }

  deleteTrip(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/trips/${id}`);
  }

  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bookings`);
  }

  getBookingsByTripId(tripId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bookings?tripId=${tripId}`);
  }

  getBookingsByUserId(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bookings?userId=${userId}`);
  }

  createBooking(booking: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/bookings`, booking);
  }

  deleteBooking(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/bookings/${id}`);
  }
}
