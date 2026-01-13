import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({
  providedIn: 'root'
})
export class InvoicePdfService {

  constructor() { }

  generateInvoice(invoice: any): void {
    
    // ===== LANDSCAPE PDF =====
    const doc = new jsPDF('l', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // ===== HEADER =====
    doc.setFontSize(20);
    doc.text('INVOICE', 14, 20);

    doc.setFontSize(10);
    doc.text(`Invoice No: ${invoice.invoiceNo}`, 14, 30);
    doc.text(`Date: ${invoice.invoiceDate}`, 14, 36);

    // ===== CUSTOMER INFO =====
    doc.text('Bill To:', 14, 50);
    doc.text(invoice.customer.name, 14, 55);
    doc.text(invoice.customer.address, 14, 60);
    doc.text(invoice.customer.email, 14, 65);

    // ===== ITEMS TABLE =====
    const tableData = invoice.items.map((item: any) => [
      item.description,
      item.qty,
      item.price.toFixed(2),
      (item.qty * item.price).toFixed(2)
    ]);

    autoTable(doc, {
      startY: 80,
      head: [['Description', 'Qty', 'Unit Price', 'Total']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 10 },

      // ===== FOOTER ON EVERY PAGE =====
      didDrawPage: (data) => {
        const pageNumber = doc.getCurrentPageInfo().pageNumber;

        doc.setFontSize(9);
        doc.setTextColor(120);

        // Footer line
        doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

        // Left footer text
        doc.text(
          'Thank you for your business',
          14,
          pageHeight - 8
        );

        // Right footer page number
        doc.text(
          `Page ${pageNumber}`,
          pageWidth - 14,
          pageHeight - 8,
          { align: 'right' }
        );
      }
    });

    // ===== TOTALS =====
    const subTotal = invoice.items.reduce(
      (sum: number, i: any) => sum + i.qty * i.price, 0
    );
    const tax = (subTotal * invoice.taxRate) / 100;
    const grandTotal = subTotal + tax;

    const finalY = (doc as any).lastAutoTable.finalY + 8;

    doc.setFontSize(11);
    doc.text(`Subtotal: ${subTotal.toFixed(2)} €`, pageWidth - 70, finalY);
    doc.text(`Tax (${invoice.taxRate}%): ${tax.toFixed(2)} €`, pageWidth - 70, finalY + 6);

    doc.setFontSize(13);
    doc.text(`Grand Total: ${grandTotal.toFixed(2)} €`,
      pageWidth - 70,
      finalY + 14
    );

    // ===== SAVE PDF =====
    doc.save(`Invoice_${invoice.invoiceNo}.pdf`);
  }
}
