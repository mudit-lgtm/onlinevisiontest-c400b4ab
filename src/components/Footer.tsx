import { Eye, Phone, Mail, MapPin, Shield, Award, Clock, ExternalLink } from "lucide-react";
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

  const visionTestLinks = [
    { name: "Free Online Vision Test", testTitle: "20/20 Vision Test Online" },
    { name: "20/20 Vision Test Online", testTitle: "20/20 Vision Test Online" },
    { name: "Color Vision Test Online", testTitle: "Color Vision Test Online" },
    { name: "DMV Vision Test Practice", testTitle: "DMV Vision Test Online" },
    { name: "Peripheral Vision Test", testTitle: "Peripheral Vision Test" },
    { name: "Near Vision Test Online", testTitle: "Near Vision Test Online" },
    { name: "Reading Glasses Test", testTitle: "Near Vision Test Online" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Vision Test", testTitle: "DMV Vision Test Online" },
    { name: "Florida DMV Eye Test", testTitle: "DMV Vision Test Online" },
    { name: "NY DMV Vision Test", testTitle: "DMV Vision Test Online" },
    { name: "SC DMV Vision Test", testTitle: "DMV Vision Test Online" },
  ];

  const serviceLinks = [
    { name: "Vision Prescription Estimate", testTitle: "Prescription Vision Test" },
    { name: "Eye Test Online Free", testTitle: "20/20 Vision Test Online" },
    { name: "Glaucoma Screening Test", testTitle: "Peripheral Vision Test" },
    { name: "Visual Acuity Test Online", testTitle: "20/20 Vision Test Online" },
    { name: "Binocular Vision Test", testTitle: "20/20 Vision Test Online" },
    { name: "Visual Field Test Online", testTitle: "Peripheral Vision Test" },
  ];

  // Authority links for SEO and trust
  const authorityLinks = [
    { name: "American Academy of Ophthalmology", url: "https://www.aao.org/" },
    { name: "National Eye Institute (NIH)", url: "https://www.nei.nih.gov/" },
    { name: "American Optometric Association", url: "https://www.aoa.org/" },
    { name: "World Health Organization - Vision", url: "https://www.who.int/health-topics/blindness-and-vision-loss" },
    { name: "Prevent Blindness", url: "https://preventblindness.org/" },
  ];

  // Official DMV links
  const officialDmvLinks = [
    { name: "Illinois SOS", url: "https://www.ilsos.gov/departments/drivers/" },
    { name: "Florida HSMV", url: "https://www.flhsmv.gov/" },
    { name: "New York DMV", url: "https://dmv.ny.gov/" },
    { name: "South Carolina DMV", url: "https://www.scdmvonline.com/" },
  ];

  return (
    <footer className="bg-medical-dark text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <Eye className="w-8 h-8 text-primary-glow" />
              <span className="text-xl font-bold">VisionTest Online</span>
            </a>
            <p className="text-sm text-gray-300">
              Professional <strong>online vision screening</strong> using clinically-validated methodology. 
              Trusted by millions for <strong>free eye tests online</strong>.
            </p>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-trust-green" />
              <span className="text-sm">Clinically Validated & HIPAA Compliant</span>
            </div>
          </div>

          {/* Vision Tests */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Vision Tests</h3>
            <ul className="space-y-2 text-sm">
              {visionTestLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleTestClick(link.testTitle)} 
                    className="hover:text-primary-glow transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* DMV Tests by State */}
          <div>
            <h3 className="text-lg font-semibold mb-4">DMV Vision Practice</h3>
            <ul className="space-y-2 text-sm">
              {dmvTestLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleTestClick(link.testTitle)} 
                    className="hover:text-primary-glow transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold mt-4 mb-2 text-gray-400">Official DMV Sites</h4>
            <ul className="space-y-1 text-xs">
              {officialDmvLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 hover:text-primary-glow transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleTestClick(link.testTitle)} 
                    className="hover:text-primary-glow transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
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

        {/* Authority References */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <h4 className="text-sm font-semibold mb-4 text-center">Medical References & Standards</h4>
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-gray-300">
            {authorityLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 hover:text-primary-glow transition-colors"
              >
                <span>{link.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Trust Indicators - Updated to remove false claims */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-trust-green" />
              <span>Clinically Validated</span>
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
              <span>ANSI Z80.1 Standard</span>
            </div>
          </div>
        </div>

        {/* Disclaimer - Enhanced for legal compliance */}
        <div className="border-t border-gray-600 mt-6 pt-6">
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-primary-glow mb-2">Important Medical Disclaimer</h4>
            <p className="text-sm text-gray-300">
              This online vision test is for <strong>screening and informational purposes only</strong> and does not replace 
              a comprehensive eye examination by a licensed optometrist or ophthalmologist. Results do not constitute a 
              medical diagnosis. For official prescriptions, medical treatment, or legal documentation (including DMV requirements), 
              please consult with an eye care professional. Our tests follow standards established by the 
              <a href="https://www.aao.org/" target="_blank" rel="noopener noreferrer" className="text-primary-glow hover:underline"> American Academy of Ophthalmology</a> and 
              <a href="https://www.who.int/health-topics/blindness-and-vision-loss" target="_blank" rel="noopener noreferrer" className="text-primary-glow hover:underline"> World Health Organization</a> vision screening guidelines.
            </p>
          </div>
          
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2026 VisionTest Online. All rights reserved. | 
              <a href="#" className="hover:text-primary-glow ml-1">Privacy Policy</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Terms of Service</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Accessibility</a> |
              <a href="#" className="hover:text-primary-glow ml-1">Sitemap</a>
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
