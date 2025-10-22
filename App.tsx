
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { CreateInvoicePage } from './pages/CreateInvoicePage';
import { DashboardPage } from './pages/DashboardPage';
import { ViewInvoicePage } from './pages/ViewInvoicePage';

function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="bg-gray-100 min-h-screen">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/create" element={<CreateInvoicePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/invoice/:id" element={<ViewInvoicePage />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
   