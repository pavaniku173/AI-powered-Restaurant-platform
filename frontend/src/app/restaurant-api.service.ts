import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MenuItem, RestaurantOrder } from './models';

@Injectable({ providedIn: 'root' })
export class RestaurantApiService {
  private readonly apiUrl = 'http://localhost:8080/api';

  constructor(private readonly http: HttpClient) {}

  getMenuItems(): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(`${this.apiUrl}/menu-items`);
  }

  createOrder(order: RestaurantOrder): Observable<RestaurantOrder> {
    return this.http.post<RestaurantOrder>(`${this.apiUrl}/orders`, order);
  }

  getOrders(): Observable<RestaurantOrder[]> {
    return this.http.get<RestaurantOrder[]>(`${this.apiUrl}/orders`);
  }
}

