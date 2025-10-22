import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Invoice, LineItem } from '../types';
import { AppContext } from '../context/AppContext';
import { InvoicePreview } from '../components/InvoicePreview';
import { useTranslations } from '../hooks/useTranslations';
import { PlusIcon } from '../components/icons/PlusIcon';
import { TrashIcon } from '../components/icons/TrashIcon';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const initialInvoiceState: Invoice = {
  id: '',
  invoiceNumber: `INV-${Date.now().toString().slice(-4)}`,
  date: getTodayDate(),
  dueDate: getTodayDate(),
  company: { name: '', address: '', logo: null },
  client: { name: '', address: '', email: '' },
  items: [{ id: `item-${Date.now()}`, description: '', quantity: 1, price: 0 }],
  taxRate: 0,
  notes: '',
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input {...props} className={`w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition bg-white text-gray-900 ${props.className}`} />
);

const TextareaField: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
    <textarea {...props} className={`w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition bg-white text-gray-900 ${props.className}`} rows={3} />
);

export const CreateInvoicePage: React.FC = () => {
  const [invoice, setInvoice] = useState<Invoice>(initialInvoiceState);
  const { addInvoice } = useContext(AppContext);
  const navigate = useNavigate();
  const t = useTranslations();

  const handleChange = <T extends HTMLInputElement | HTMLTextAreaElement>(
    e: React.ChangeEvent<T>,
    section: keyof Invoice,
    field?: keyof Invoice['company'] | keyof Invoice['client']
  ) => {
    const { name, value } = e.target;
    if (section === 'company' || section === 'client') {
      setInvoice(prev => ({ ...prev, [section]: { ...prev[section], [field || name]: value } }));
    } else {
      setInvoice(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleItemChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const items = [...invoice.items];
    items[index] = { ...items[index], [name]: name === 'description' ? value : parseFloat(value) || 0 };
    setInvoice(prev => ({ ...prev, items }));
  };

  const handleAddItem = () => {
    const newItem: LineItem = { id: `item-${Date.now()}`, description: '', quantity: 1, price: 0 };
    setInvoice(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const handleRemoveItem = (index: number) => {
    setInvoice(prev => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
  };
  
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setInvoice(prev => ({
          ...prev,
          company: { ...prev.company, logo: event.target?.result as string }
        }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInvoice({ ...invoice, id: `inv-${Date.now()}` });
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">{t.newInvoice}</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Fields */}
          <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.invoiceNumber}</label>
                  <InputField type="text" name="invoiceNumber" value={invoice.invoiceNumber} onChange={(e) => handleChange(e, 'invoiceNumber')} placeholder={t.invoiceNumber} />
                </div>
              </div>
            
            {/* Bill From */}
            <fieldset className="border p-4 rounded-md">
              <legend className="px-2 font-semibold text-gray-700">{t.billFrom}</legend>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.yourCompanyName}</label>
                  <InputField type="text" name="name" value={invoice.company.name} onChange={(e) => handleChange(e, 'company', 'name')} placeholder={t.yourCompanyName} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.yourCompanyAddress}</label>
                  <TextareaField name="address" value={invoice.company.address} onChange={(e) => handleChange(e, 'company', 'address')} placeholder={t.yourCompanyAddress} />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">{t.uploadLogo}</label>
                    <InputField type="file" accept="image/*" onChange={handleLogoUpload} className="p-0 border-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"/>
                </div>
              </div>
            </fieldset>

            {/* Bill To */}
            <fieldset className="border p-4 rounded-md">
              <legend className="px-2 font-semibold text-gray-700">{t.billTo}</legend>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.clientName}</label>
                  <InputField type="text" name="name" value={invoice.client.name} onChange={(e) => handleChange(e, 'client', 'name')} placeholder={t.clientName} />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700">{t.clientEmail}</label>
                  <InputField type="email" name="email" value={invoice.client.email} onChange={(e) => handleChange(e, 'client', 'email')} placeholder={t.clientEmail} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.clientAddress}</label>
                  <TextareaField name="address" value={invoice.client.address} onChange={(e) => handleChange(e, 'client', 'address')} placeholder={t.clientAddress} />
                </div>
              </div>
            </fieldset>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.invoiceDate}</label>
                  <InputField type="date" name="date" value={invoice.date} onChange={(e) => handleChange(e, 'date')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.dueDate}</label>
                  <InputField type="date" name="dueDate" value={invoice.dueDate} onChange={(e) => handleChange(e, 'dueDate')} />
                </div>
            </div>

            {/* Items */}
            <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">{t.items}</h3>
                <div className="space-y-4">
                    {invoice.items.map((item, index) => (
                        <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                            <InputField type="text" name="description" placeholder={t.description} value={item.description} onChange={(e) => handleItemChange(index, e)} className="col-span-5"/>
                            <InputField type="number" name="quantity" placeholder={t.quantity} value={item.quantity} onChange={(e) => handleItemChange(index, e)} className="col-span-2 text-center" min="0"/>
                            <InputField type="number" name="price" placeholder={t.price} value={item.price} onChange={(e) => handleItemChange(index, e)} className="col-span-2 text-end" min="0" step="0.01"/>
                            <div className="col-span-2 text-end text-gray-700 font-medium">{(item.quantity * item.price).toFixed(2)}</div>
                            <button type="button" onClick={() => handleRemoveItem(index)} className="col-span-1 text-red-500 hover:text-red-700 flex justify-center items-center">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
                <button type="button" onClick={handleAddItem} className="mt-4 flex items-center gap-2 text-primary-600 hover:text-primary-800 font-semibold text-sm">
                    <PlusIcon className="w-5 h-5"/>
                    {t.addItem}
                </button>
            </div>
            
            {/* Tax and Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">{t.tax} (%)</label>
                  <InputField type="number" name="taxRate" value={invoice.taxRate} onChange={(e) => handleChange(e, 'taxRate')} min="0" step="0.1" placeholder="0" />
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">{t.notes}</label>
                <TextareaField name="notes" value={invoice.notes} onChange={(e) => handleChange(e, 'notes')} placeholder={t.notesPlaceholder}/>
            </div>

            <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-700 transition duration-300">
              {t.saveInvoice}
            </button>
          </div>

          {/* Invoice Preview */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <InvoicePreview invoice={invoice} />
          </div>
        </div>
      </form>
    </div>
  );
};