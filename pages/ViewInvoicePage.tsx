
import React, { useContext, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { InvoicePreview } from '../components/InvoicePreview';
import { useTranslations } from '../hooks/useTranslations';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { TrashIcon } from '../components/icons/TrashIcon';

export const ViewInvoicePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getInvoice, deleteInvoice } = useContext(AppContext);
  const navigate = useNavigate();
  const t = useTranslations();
  const [isDeleting, setIsDeleting] = useState(false);

  const invoice = getInvoice(id || '');

  const handleDownloadPDF = () => {
    const input = document.getElementById('invoice-preview');
    if (input) {
      html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`invoice-${invoice?.invoiceNumber}.pdf`);
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = () => {
      if(invoice) {
        deleteInvoice(invoice.id);
        navigate('/dashboard');
      }
  };

  if (!invoice) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Invoice not found</h2>
        <Link to="/dashboard" className="text-primary-600 hover:underline mt-4 inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto p-4 md:p-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">{t.invoice} #{invoice.invoiceNumber}</h1>
            <div className="flex items-center gap-2 flex-wrap justify-center">
                <button onClick={handleDownloadPDF} className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">
                    {t.downloadPDF}
                </button>
                <button onClick={handlePrint} className="bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-700 transition duration-300">
                    {t.print}
                </button>
                <button onClick={() => setIsDeleting(true)} className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300 flex items-center gap-2">
                    <TrashIcon className="w-5 h-5" /> {t.delete}
                </button>
            </div>
        </div>
        
        <div id="invoice-to-print">
            <InvoicePreview invoice={invoice} />
        </div>
      </div>
      {isDeleting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <h3 className="text-lg font-bold mb-4">{t.confirmDelete}</h3>
                <p className="text-gray-600 mb-6">This action cannot be undone.</p>
                <div className="flex justify-center gap-4">
                    <button onClick={() => setIsDeleting(false)} className="bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg hover:bg-gray-400">{t.cancel}</button>
                    <button onClick={handleDelete} className="bg-red-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-700">{t.delete}</button>
                </div>
            </div>
        </div>
      )}
      <style>{`
        @media print {
            body * {
                visibility: hidden;
            }
            #invoice-to-print, #invoice-to-print * {
                visibility: visible;
            }
            #invoice-to-print {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
            }
        }
      `}</style>
    </div>
  );
};
   