import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UserWithOrders } from './user-with-orders';

@Injectable({ providedIn: 'root' })
export class NPlusOneService {
  private http = inject(HttpClient);

  // 1 query for the users + 1 query per user for their orders.
  nPlusOne(userIds: number[]): Observable<UserWithOrders[]> {
    return this.http.get<UserWithOrders[]>(`${environment.apiUrl}/api/admin/test/n-plus-one`, {
      params: { userIds: userIds.join(',') }
    });
  }

  // 2 queries: the users, then all their orders with WHERE user_id IN (...).
  optimized(userIds: number[]): Observable<UserWithOrders[]> {
    return this.http.get<UserWithOrders[]>(`${environment.apiUrl}/api/admin/test/optimized`, {
      params: { userIds: userIds.join(',') }
    });
  }
}
