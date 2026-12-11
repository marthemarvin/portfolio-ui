import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Experience } from '../experiences/experience';

@Injectable({ providedIn: 'root' })
export class SqlInjectionService {
  private http = inject(HttpClient);

  // Hits the public, DELIBERATELY VULNERABLE endpoint that builds SQL by
  // string concatenation. Demo only — do not deploy the backend endpoint.
  search(position: string): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${environment.apiUrl}/api/experiences/search`, {
      params: { position }
    });
  }
}
