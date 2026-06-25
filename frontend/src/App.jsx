import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProductProvider } from './context/ProductContext';
import PublicShowcase from './pages/PublicShowcase';
import Dashboard from './pages/Dashboard';
import ProductManagement from './pages/ProductManagement';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Toaster position="bottom-right" />
        <Routes>
          <Route path="/" element={<PublicShowcase />} />
          <Route path="/admin" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductManagement />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;