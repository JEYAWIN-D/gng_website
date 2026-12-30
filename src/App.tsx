import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { EnquiryTrayProvider } from '@/context/EnquiryTrayContext';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { IndustriesPage } from '@/pages/IndustriesPage';
import { ManufacturingPage } from '@/pages/ManufacturingPage';
import { QualityPage } from '@/pages/QualityPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { ClientsPage } from '@/pages/ClientsPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const App: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <EnquiryTrayProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/manufacturing" element={<ManufacturingPage />} />
            <Route path="/quality" element={<QualityPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </EnquiryTrayProvider>
  </MotionConfig>
);

export default App;
