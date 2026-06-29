import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import HowToHelp from './components/HowToHelp';
import UpcomingEvents from './components/UpcomingEvents';
import CommunityResources from './components/CommunityResources';
import DonationSection from './components/DonationSection';
import ReportAbuse from './components/ReportAbuse';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Mission />
        <HowToHelp />
        <UpcomingEvents />
        <CommunityResources />
        <DonationSection />
        <ReportAbuse />
      </main>
      <Footer />
    </div>
  );
}

