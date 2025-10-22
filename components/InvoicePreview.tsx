
import React, { useMemo } from 'react';
import type { Invoice } from '../types';
import { useTranslations } from '../hooks/useTranslations';

interface InvoicePreviewProps {
  invoice: Invoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  const t = useTranslations();

  const { subtotal, taxAmount, grandTotal } = useMemo(() => {
    const subtotal = invoice.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const taxAmount = subtotal * (invoice.taxRate / 100);
    const grandTotal = subtotal + taxAmount;
    return { subtotal, taxAmount, grandTotal };
  }, [invoice.items, invoice.taxRate]);
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA').format(date); // YYYY-MM-DD format
  }

  return (
    <div className="p-8 bg-white rounded-lg shadow-lg" id="invoice-preview">
      <header className="flex justify-between items-start pb-6 border-b">
        <div>
          {invoice.company.logo && <img src={invoice.company.logo} alt="Company Logo" className="h-16 w-auto mb-4" />}
          <h1 className="text-2xl font-bold text-gray-800">{invoice.company.name || t.yourCompanyName}</h1>
          <p className="text-gray-500 whitespace-pre-line">{invoice.company.address || t.yourCompanyAddress}</p>
        </div>
        <div className="text-end">
          <h2 className="text-3xl font-bold uppercase text-gray-700">{t.invoice}</h2>
          <p className="text-gray-500 mt-2">{t.invoiceNumber} {invoice.invoiceNumber}</p>
          <p className="text-gray-500">{t.date}: {formatDate(invoice.date)}</p>
          <p className="text-gray-500">{t.dueDate}: {formatDate(invoice.dueDate)}</p>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4 mt-8">
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{t.billTo}</h3>
          <p className="font-bold text-gray-800 mt-2">{invoice.client.name || t.clientName}</p>
          <p className="text-gray-500 whitespace-pre-line">{invoice.client.address || t.clientAddress}</p>
          <p className="text-gray-500">{invoice.client.email || t.clientEmail}</p>
        </div>
      </section>

      <section className="mt-8">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-sm font-semibold text-gray-600 uppercase tracking-wider">{t.description}</th>
              <th className="p-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">{t.quantity}</th>
              <th className="p-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-end">{t.price}</th>
              <th className="p-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-end">{t.total}</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                <td className="p-3 text-gray-700">{item.description}</td>
                <td className="p-3 text-gray-700 text-center">{item.quantity}</td>
                <td className="p-3 text-gray-700 text-end">{item.price.toFixed(2)}</td>
                <td className="p-3 text-gray-700 text-end">{(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8 flex justify-end">
        <div className="w-full max-w-xs text-gray-700">
          <div className="flex justify-between py-2">
            <span>{t.subtotal}</span>
            <span>{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2">
            <span>{t.tax} ({invoice.taxRate}%)</span>
            <span>{taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-3 border-t-2 border-gray-200 mt-2">
            <span className="font-bold text-lg">{t.grandTotal}</span>
            <span className="font-bold text-lg">{grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      {invoice.notes && (
        <section className="mt-8">
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{t.notes}</h3>
          <p className="text-gray-500 mt-2 whitespace-pre-line">{invoice.notes}</p>
        </section>
      )}
    </div>
  );
};
   