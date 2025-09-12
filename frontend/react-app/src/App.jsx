import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layouts/Layout';
import HomePage from './components/pages/HomePage';
import LoadingPage from './components/pages/LoadingPage';
import OutputPage from './components/pages/OutputPage';
import TravelListPage from './components/pages/TravelListPage';
import CardViewPage from './components/pages/CardViewPage';
import RouteGuard from './components/common/RouteGuard';
import { NavigationProvider } from './contexts/NavigationContext';
import { AppProvider } from './contexts/AppContext';
import { ROUTES } from './utils/constants';

function App() {
  return (
    <Router>
      <AppProvider>
        <NavigationProvider>
          <Layout>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route 
                path={ROUTES.LOADING} 
                element={
                  <RouteGuard requireData={true} dataKey="formData">
                    <LoadingPage />
                  </RouteGuard>
                } 
              />
              <Route 
                path={ROUTES.OUTPUT} 
                element={
                  <RouteGuard requireData={true} dataKey="itinerary">
                    <OutputPage />
                  </RouteGuard>
                } 
              />
              <Route 
                path={ROUTES.ITINERARY_TIMELINE} 
                element={
                  <RouteGuard requireData={true} dataKey="itinerary">
                    <TravelListPage />
                  </RouteGuard>
                } 
              />
              <Route 
                path={ROUTES.ITINERARY_CARD} 
                element={
                  <RouteGuard requireData={true} dataKey="itinerary">
                    <CardViewPage />
                  </RouteGuard>
                } 
              />
            </Routes>
          </Layout>
        </NavigationProvider>
      </AppProvider>
    </Router>
  );
}

export default App;