import { Component } from '@angular/core';
import { InvoicePdfService } from '../invoice-pdf.service';

@Component({
  selector: 'app-invoice',
  imports: [],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.css'
})
export class InvoiceComponent {
 invoiceData = {
    invoiceNo: 'INV-2026-001',
    invoiceDate: '2026-01-10',
    customer: {
      name: 'John Doe',
      address: 'Berlin, Germany',
      email: 'john.doe@email.com'
    },
    items: [
      { description: 'Web Development Service', qty: 2, price: 500 },
      { description: 'Maintenance Support', qty: 1, price: 200 }
    ],
    taxRate: 10
  };

  constructor(private pdfService: InvoicePdfService) {}

  downloadInvoice(): void {
    this.pdfService.generateInvoice(this.invoiceData);
  }
}


