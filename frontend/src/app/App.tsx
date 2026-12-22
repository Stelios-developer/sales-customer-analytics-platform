import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from '../dashboard/Dashboard';
import SalesAnalysis from '../sales/SalesAnalysis';
import Orders from '../orders/Orders';
import Customers from '../customers/Customers';
import Products from '../products/Products';
import CustomerSegmentation from '../segmentation/CustomerSegmentation';
import SalesForecasting from '../forecasting/SalesForecasting';
import UploadDataset from '../imports/UploadDataset';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="sales" element={<SalesAnalysis />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="products" element={<Products />} />
          <Route path="segments" element={<CustomerSegmentation />} />
          <Route path="forecast" element={<SalesForecasting />} />
          <Route path="upload" element={<UploadDataset />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
