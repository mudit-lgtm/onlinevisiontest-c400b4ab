import { Eye, Phone, Mail, MapPin, Shield, Award, Clock } from "lucide-react";
import { useState } from "react";
import VisionTestModal from "./VisionTestModal";

const Footer = () => {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTestClick = (testTitle: string) => {
    setSelectedTest(testTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedTest(null);
    setIsModalOpen(false);
  };

  return (
    <footer className="bg-medical-dark text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Eye className="w-8 h-8 text-primary-glow" />
              <span className="text-xl font-bold">VisionTest Online</span>
            </div>
            <p className="text-sm text-gray-300">
              Professional online vision testing with FDA-approved accuracy. 
              Trusted by millions for comprehensive eye health assessments.
            </p>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-trust-green" />
              <span className="text-sm">FDA Approved & HIPAA Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Vision Tests</h3>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => handleTestClick('20/20 Vision Test Online')} className="hover:text-primary-glow transition-colors text-left">Free Online Vision Test</button></li>
              <li><button onClick={() => handleTestClick('20/20 Vision Test Online')} className="hover:text-primary-glow transition-colors text-left">20/20 Vision Test</button></li>
              <li><button onClick={() => handleTestClick('Color Vision Test Online')} className="hover:text-primary-glow transition-colors text-left">Color Vision Test</button></li>
              <li><button onClick={() => handleTestClick('DMV Vision Test Online')} className="hover:text-primary-glow transition-colors text-left">DMV Vision Test</button></li>
              <li><button onClick={() => handleTestClick('Peripheral Vision Test')} className="hover:text-primary-glow transition-colors text-left">Peripheral Vision Test</button></li>
              <li><button onClick={() => handleTestClick('Near Vision Test Online')} className="hover:text-primary-glow transition-colors text-left">Near Vision Test</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-glow transition-colors">Vision Prescription</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Contact Lens Fitting</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Eye Health Screening</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Vision Therapy</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Binocular Vision Test</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Field Vision Test</a></li>
            </ul>
          </div>

        {/* Contact Info */}
        <div id="contact">
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary-glow" />
                <span>1-800-VISION (1-800-847-4667)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-glow" />
                <span>support@visiontest.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary-glow" />
                <span>Available Nationwide</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary-glow" />
                <span>24/7 Online Testing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-wrap justify-center items-center space-x-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-trust-green" />
              <span>FDA Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-warning-amber" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-trust-green" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-warning-amber" />
              <span>ISO 27001 Certified</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-gray-600 mt-6 pt-6">
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-primary-glow mb-2">Important Disclaimer</h4>
            <p className="text-sm text-gray-300">
              This website is not affiliated with, endorsed by, or sponsored by any vision test brand or website. 
              All tests are provided for informational and screening purposes only. Results should not replace 
              professional eye care or comprehensive eye examinations by licensed optometrists or ophthalmologists.
            </p>
          </div>
          
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2025 VisionTest Online. All rights reserved. | 
              <a href="#" className="hover:text-primary-glow ml-1">Privacy Policy</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Terms of Service</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Accessibility</a>
            </p>
          </div>
        </div>
      </div>
      
      {/* Test Modal */}
      {selectedTest && (
        <VisionTestModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          testType={selectedTest}
        />
      )}
    </footer>
  );
};

export default Footer;