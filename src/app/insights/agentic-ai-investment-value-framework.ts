import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-agentic-ai-investment-value-framework',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './agentic-ai-investment-value-framework.html',
  styleUrl: './agentic-ai-investment-value-framework.css',
})
export class AgenticAiInvestmentValueFramework {
  readonly showBackToTop = signal(false);

  onFrameworkMapClick(): void {
    this.showBackToTop.set(true);
  }

  returnToFrameworkMap(): void {
    this.showBackToTop.set(false);
    document.getElementById('framework-map')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }
}
