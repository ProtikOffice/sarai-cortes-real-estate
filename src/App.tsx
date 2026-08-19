import React, { useState, useEffect } from 'react';
import { Property, FilterState } from './types';
import { DEMO_PROPERTIES } from './data/properties';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScheduleShowingModal } from './components/ScheduleShowingModal';

import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { BuyersPage } from './pages/BuyersPage';
import { SellersPage } from './pages/SellersPage';
import { NeighborhoodsPage } from './pages/NeighborhoodsPage';
import { ContactPage } from './pages/ContactPage';
import { ScheduleShowingPage } from './pages/ScheduleShowingPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState<boolean>(false);
  const [modalProperty, setModalProperty] = useState<Property | null>(null);
  const [propertyFilters, setPropertyFilters] = useState<Partial<FilterState>>({});
  const [selectedNeighborhoodId, setSelectedNeighborhoodId] = useState<string | undefined>(undefined);

  // Synchronize with URL hash for clean navigation and bookmarking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setCurrentPage('home');
        return;
      }

      if (hash.startsWith('property/')) {
        const propId = hash.replace('property/', '');
        const found = DEMO_PROPERTIES.find((p) => p.id === propId);
        if (found) {
          setSelectedProperty(found);
          setCurrentPage('property-details');
          return;
        }
      }

      const validPages = [
        'home',
        'properties',
        'about',
        'buyers',
        'sellers',
        'neighborhoods',
        'contact',
        'schedule-showing',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    // Initial load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string, params?: any) => {
    setCurrentPage(page);

    if (page === 'property-details' && params?.property) {
      setSelectedProperty(params.property);
      window.location.hash = `property/${params.property.id}`;
    } else if (page === 'neighborhoods' && params?.neighborhoodId) {
      setSelectedNeighborhoodId(params.neighborhoodId);
      window.location.hash = 'neighborhoods';
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPage('property-details');
    window.location.hash = `property/${property.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenScheduleModal = (property?: Property) => {
    setModalProperty(property || selectedProperty || DEMO_PROPERTIES[0]);
    setIsScheduleModalOpen(true);
  };

  const handleSearchFromHero = (filters: Partial<FilterState>) => {
    setPropertyFilters(filters);
    navigateTo('properties');
  };

  const handleExploreNeighborhood = (neighborhoodName: string) => {
    setPropertyFilters({ location: neighborhoodName });
    navigateTo('properties');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-200 selection:text-amber-950 font-sans">
      {/* Sticky Header Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenScheduleModal={() => handleOpenScheduleModal()}
      />

      {/* Main Page View Renderer */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProperty={handleSelectProperty}
            onScheduleShowing={handleOpenScheduleModal}
            onSearch={handleSearchFromHero}
          />
        )}

        {currentPage === 'properties' && (
          <PropertiesPage
            onSelectProperty={handleSelectProperty}
            onScheduleShowing={handleOpenScheduleModal}
            initialFilters={propertyFilters}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'property-details' && (
          <PropertyDetailsPage
            property={selectedProperty || DEMO_PROPERTIES[0]}
            onBack={() => navigateTo('properties')}
            onSelectProperty={handleSelectProperty}
            onScheduleShowing={handleOpenScheduleModal}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'buyers' && (
          <BuyersPage
            onNavigate={navigateTo}
            onScheduleShowing={() => handleOpenScheduleModal()}
          />
        )}

        {currentPage === 'sellers' && <SellersPage onNavigate={navigateTo} />}

        {currentPage === 'neighborhoods' && (
          <NeighborhoodsPage
            onExploreNeighborhood={handleExploreNeighborhood}
            selectedNeighborhoodId={selectedNeighborhoodId}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}

        {currentPage === 'schedule-showing' && (
          <ScheduleShowingPage
            preselectedProperty={selectedProperty}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Site-wide Premium Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Quick Schedule Showing Modal */}
      <ScheduleShowingModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        selectedProperty={modalProperty}
      />
    </div>
  );
}
