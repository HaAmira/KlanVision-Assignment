import { useCallback, useState } from 'react';
import CorporateHeader from './components/sections/CorporateHeader.jsx';
import HeroSection from './components/sections/HeroSection.jsx';
import ServicesSection from './components/sections/ServicesSection.jsx';
import ProductPortfolioSection from './components/sections/ProductPortfolioSection.jsx';
import ProcurementSolutionsSection from './components/sections/ProcurementSolutionsSection.jsx';
import ProcurementNetworkSection from './components/sections/ProcurementNetworkSection.jsx';
import DocumentationComplianceSection from './components/sections/DocumentationComplianceSection.jsx';
import CustomsComplianceSection from './components/sections/CustomsComplianceSection.jsx';
import QualityAssuranceSection from './components/sections/QualityAssuranceSection.jsx';
import SupplyChainOperationsSection from './components/sections/SupplyChainOperationsSection.jsx';
import TradeProcessSection from './components/sections/TradeProcessSection.jsx';
import WarehousingDistributionSection from './components/sections/WarehousingDistributionSection.jsx';
import GlobalNetworkSection from './components/sections/GlobalNetworkSection.jsx';
import WhyChooseNeonSection from './components/sections/WhyChooseNeonSection.jsx';
import FeedbackSection from './components/sections/FeedbackSection.jsx';
import BusinessEnquirySection from './components/sections/BusinessEnquirySection.jsx';
import CorporateFooter from './components/sections/CorporateFooter.jsx';
import EnquiryModal from './components/ui/EnquiryModal.jsx';
import BackToTop from './components/ui/BackToTop.jsx';

/**
 * Neon Global Trade — Corporate Homepage
 * Renders all 17 mandatory assignment sections in exact specified order,
 * coordinated with a shared native <dialog> enquiry modal.
 */
export default function App() {
  const [modalState, setModalState] = useState({
    open: false,
    mode: 'quote',
    category: '',
    role: 'buyer',
  });

  const handleOpenModal = useCallback((mode = 'quote', options = {}) => {
    setModalState({
      open: true,
      mode,
      category: options.category || '',
      role: options.role || 'buyer',
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* 1. Corporate Header & Navigation */}
      <CorporateHeader onOpenModal={handleOpenModal} />

      <main id="main-content" className="flex-1">
        {/* 2. Global Trade Hero Section */}
        <HeroSection onOpenModal={handleOpenModal} />

        {/* 3. Our Comprehensive Services */}
        <ServicesSection onOpenModal={handleOpenModal} />

        {/* 4. Explore Our Global Product Portfolio */}
        <ProductPortfolioSection onOpenModal={handleOpenModal} />

        {/* 5. Procurement Solutions */}
        <ProcurementSolutionsSection onOpenModal={handleOpenModal} />

        {/* 6. Why Choose Our Procurement Network? */}
        <ProcurementNetworkSection onOpenModal={handleOpenModal} />

        {/* 7. Documentation & Compliance */}
        <DocumentationComplianceSection onOpenModal={handleOpenModal} />

        {/* 8. Customs & Trade Compliance */}
        <CustomsComplianceSection />

        {/* 9. Quality Assurance */}
        <QualityAssuranceSection />

        {/* 10. End-to-End Logistics Supply Chain Operations */}
        <SupplyChainOperationsSection />

        {/* 11. How RELANCE / Neon Global Trade Works */}
        <TradeProcessSection onOpenModal={handleOpenModal} />

        {/* 12. Warehousing & Distribution */}
        <WarehousingDistributionSection onOpenModal={handleOpenModal} />

        {/* 13. Global Buyers & Suppliers */}
        <GlobalNetworkSection onOpenModal={handleOpenModal} />

        {/* 14. Why Businesses Choose Neon */}
        <WhyChooseNeonSection />

        {/* 15. Trusted by Businesses Worldwide */}
        <FeedbackSection onOpenModal={handleOpenModal} />

        {/* 16. Global Business Enquiry & Call to Action */}
        <BusinessEnquirySection onOpenModal={handleOpenModal} />
      </main>

      {/* 17. Corporate Footer */}
      <CorporateFooter onOpenModal={handleOpenModal} />

      {/* Shared Native <dialog> Modal for Quotes, Partnerships, Specs & Feedback */}
      <EnquiryModal modalState={modalState} onClose={handleCloseModal} />

      {/* Scroll-position-aware Back to Top control */}
      <BackToTop />
    </div>
  );
}
