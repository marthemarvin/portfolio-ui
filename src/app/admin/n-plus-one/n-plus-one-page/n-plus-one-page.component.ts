import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PageHeaderComponent } from '../../../shared/page-header/page-header.component';
import { NPlusOneService } from '../n-plus-one.service';
import { UserWithOrders } from '../user-with-orders';

// Calls the N+1 and the optimized endpoint with the same user id range and shows how long each took.
@Component({
  selector: 'app-n-plus-one-page',
  standalone: true,
  imports: [PageHeaderComponent],
  templateUrl: './n-plus-one-page.component.html'
})
export class NPlusOnePageComponent {
  private service = inject(NPlusOneService);

  users: UserWithOrders[] | null = null;
  lastRun = '';
  loading = false;
  error = '';

  runNPlusOne(fromId: string, toId: string): void {
    this.run('N+1', this.service.nPlusOne(Number(fromId), Number(toId)));
  }

  runOptimized(fromId: string, toId: string): void {
    this.run('Optimized', this.service.optimized(Number(fromId), Number(toId)));
  }

  private run(label: string, request: Observable<UserWithOrders[]>): void {
    this.loading = true;
    this.error = '';
    const start = performance.now();

    request.subscribe({
      next: users => {
        this.users = users;
        this.lastRun = `${label}: ${Math.round(performance.now() - start)} ms`;
        this.loading = false;
      },
      error: () => {
        this.error = `${label} request failed.`;
        this.loading = false;
      }
    });
  }
}
