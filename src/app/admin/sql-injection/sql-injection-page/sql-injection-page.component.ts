import { Component, inject } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/page-header/page-header.component';
import { SqlInjectionService } from '../sql-injection.service';
import { Experience } from '../../experiences/experience';

// Searches experiences by position through a vulnerable endpoint so the
// `position` input can be used to inject SQL. Demo only.
@Component({
  selector: 'app-sql-injection-page',
  standalone: true,
  imports: [PageHeaderComponent],
  templateUrl: './sql-injection-page.component.html'
})
export class SqlInjectionPageComponent {
  private service = inject(SqlInjectionService);

  // Classic always-true payload. No trailing clause after the input, so no `--` needed.
  readonly injectPayload = "' OR '1'='1";

  results: Experience[] | null = null;
  lastQuery = '';
  loading = false;
  error = '';

  search(position: string): void {
    this.loading = true;
    this.error = '';
    this.lastQuery = position;

    this.service.search(position).subscribe({
      next: rows => {
        this.results = rows;
        this.loading = false;
      },
      error: () => {
        // Malformed injection often makes the DB throw — that error is itself a signal.
        this.error = 'Request failed — the database rejected the SQL (try a cleaner payload).';
        this.results = null;
        this.loading = false;
      }
    });
  }
}
