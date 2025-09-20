import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MenuBar from '../components/MenuBar';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = lazy(() => import('../pages/Home'));
const AgentShowcase = lazy(() => import('../pages/AgentShowcase'));
const SearchDemo = lazy(() => import('../pages/SearchDemo'));
const PropertySearch = lazy(() => import('../pages/PropertySearch'));
const PropertyDetails = lazy(() => import('../pages/PropertyDetails'));
const Login = lazy(() => import('../pages/Login'));
const UploadProperty = lazy(() => import('../pages/UploadProperty'));

export default function AppRoutes() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <MenuBar />
        <Header />
        <main style={{ flex: 1 }}>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/agent" element={<AgentShowcase />} />
              <Route path="/search-demo" element={<SearchDemo />} />
              <Route path="/property-search" element={<PropertySearch />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/upload-property" element={<UploadProperty />} />
              {/* Add more routes here */}
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
