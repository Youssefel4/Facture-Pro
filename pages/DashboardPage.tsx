
import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';
import { PlusIcon } from '../components/icons/PlusIcon';

export const DashboardPage: React.FC = () => {
  const { invoices } = useContext(AppContext);
  const navigate = useNavigate();
  const t = useTranslations();

  const calculateTotal = (invoice) => {
    const subtotal = invoice.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const taxAmount = subtotal * (invoice.taxRate / 100);
    return subtotal + taxAmount;
  };
  
  const isDue = (dueDate) => new Date(dueDate) < new Date();

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">{t.myInvoices}</h1>
        <button
          onClick={() => navigate('/create')}
          className="inline-flex items-center gap-2 bg-primary-600 text-white font-bold py-2 px-4 rounded-lg shadow hover:bg-primary-700 transition duration-300"
        >
          <PlusIcon className="w-5 h-5"/>
          {t.createInvoice}
        </button>
      </div>

      {invoices.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">{t.noInvoices}</p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <ul role="list" className="divide-y divide-gray-200">
            {invoices.map((invoice) => (
              <li key={invoice.id}>
                <Link to={`/invoice/${invoice.id}`} className="block hover:bg-gray-50">
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-primary-600 truncate">{t.invoice} #{invoice.invoiceNumber}</p>
                      <div className="ms-2 flex-shrink-0 flex">
                        <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          isDue(invoice.dueDate) ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {isDue(invoice.dueDate) ? t.due : t.paid}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">
                          {invoice.client.name}
                        </p>
                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ms-6">
                           {new Date(invoice.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center text-lg font-semibold text-gray-800 sm:mt-0">
                        ${calculateTotal(invoice).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
   