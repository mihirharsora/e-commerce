import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

/**
 * Thin wrapper around PrimeNG's MessageService so any component or service
 * can show toast notifications without importing MessageService directly.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private msg = inject(MessageService);

  success(summary: string, detail?: string) {
    this.msg.add({ severity: 'success', summary, detail, life: 3000 });
  }

  error(summary: string, detail?: string) {
    this.msg.add({ severity: 'error', summary, detail, life: 4000 });
  }

  info(summary: string, detail?: string) {
    this.msg.add({ severity: 'info', summary, detail, life: 3000 });
  }

  test(message: string) {
    this.msg.add({ severity: 'info', summary: 'Test', detail: message, life: 2500 });
  }
}
