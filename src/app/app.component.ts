import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="min-vh-100 d-flex flex-column">
      <header class="navbar navbar-expand-lg border-bottom bg-body">
        <div class="container">
          <a class="navbar-brand fw-bold" href="/"><span>boodoo + angular</span></a>
          <button type="button" class="btn btn-outline-secondary btn-sm" (click)="toggleTheme()">
            <span>{{ dark() ? 'Light Mode' : 'Dark Mode' }}</span>
          </button>
        </div>
      </header>

      <main class="container py-5 flex-grow-1">
        <section class="text-center mb-5">
          <span class="badge bg-primary mb-2">Angular 19 + TypeScript</span>
          <h1 class="display-5 fw-bold mb-3">Boodoo Angular Starter</h1>
          <p class="lead text-muted mb-4">
            Standalone Angular components powered by Boodoo CSS and design tokens.
          </p>
          <div class="d-flex justify-content-center gap-2">
            <button type="button" class="btn btn-primary" (click)="toggleDetails()">
              <span>{{ showDetails() ? 'Hide' : 'Show' }} Details</span>
            </button>
            <a href="https://boodooframework.com/" class="btn btn-outline-secondary"><span>Read Docs</span></a>
          </div>
        </section>

        @if (showDetails()) {
          <section class="card mb-4">
            <div class="card-body">
              <h2 class="h5 card-title">Ready for Production</h2>
              <p class="card-text text-muted mb-0">
                Includes zero-dependency Boodoo CSS, runtime dark mode switching, and strict TypeScript configuration.
              </p>
            </div>
          </section>
        }
      </main>

      <footer class="border-top py-4">
        <div class="container text-center">
          <p class="text-muted mb-0">Built with Boodoo Framework</p>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent {
  dark = signal(false);
  showDetails = signal(false);

  toggleTheme(): void {
    const next = !this.dark();
    this.dark.set(next);
    document.documentElement.setAttribute('data-boodoo-theme', next ? 'dark' : 'light');
  }

  toggleDetails(): void {
    this.showDetails.update((v) => !v);
  }
}
