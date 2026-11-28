import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UserWithOrders } from './user-with-orders';

@Injectable({ providedIn: 'root' })
export class NPlusOneService {
  private http = inject(HttpClient);

  // 1 query for the users + 1 query per user for their orders.
  nPlusOne(fromId: number, toId: number): Observable<UserWithOrders[]> {
    return this.http.get<UserWithOrders[]>(`${environment.apiUrl}/api/admin/test/n-plus-one`, {
      params: { fromId, toId }
    });
  }

  // 2 queries: the users, then all their orders with WHERE user_id IN (...).
  optimized(fromId: number, toId: number): Observable<UserWithOrders[]> {
    return this.http.get<UserWithOrders[]>(`${environment.apiUrl}/api/admin/test/optimized`, {
      params: { fromId, toId }
    });
  }
}
