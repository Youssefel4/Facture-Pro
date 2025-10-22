import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';
import type { Language } from '../types';

export const Navbar: React.FC = () => {
  const { language, setLanguage } = useContext(AppContext);
  const t = useTranslations();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  const linkClass = "text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-md text-sm font-medium";
  const activeLinkClass = "text-primary-600 bg-primary-50";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 text-primary-600 font-bold text-xl">
              {t.appName}
            </NavLink>
            <div className="hidden md:block">
              <div className="ms-10 flex items-baseline space-x-4">
                <NavLink to="/" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>{t.home}</NavLink>
                <NavLink to="/create" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>{t.createInvoice}</NavLink>
                <NavLink to="/dashboard" className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : ''}`}>{t.dashboard}</NavLink>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <div className="relative">
              <select
                value={language}
                onChange={handleLanguageChange}
                className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pe-8 rounded-md shadow-sm text-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-gray-800"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};