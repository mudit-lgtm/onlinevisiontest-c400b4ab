import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Eye, Phone, MapPin, Mail } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import VisionTestModal from "./VisionTestModal";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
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

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "Vision Tests", href: "#vision-tests" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact", onClick: handleContactClick },
  ];

  return (
    <header className="bg-background border-b border-border shadow-card sticky top-0 z-50">
      {/* Top bar with contact info */}
      <div className="bg-medical-light border-b border-border">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm text-medical-dark">
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>1-800-VISION</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@visiontest.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Available Nationwide | FDA Approved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Eye className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-medical-dark">VisionTest Online</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={item.onClick}
                className="text-medical-dark hover:text-primary transition-colors duration-200 font-medium cursor-pointer"
              >
                {item.name}
              </a>
            ))}
            <Button 
              className="bg-gradient-primary text-primary-foreground hover:shadow-hover transition-all duration-300"
              onClick={() => handleTestClick('20/20 Vision Test Online')}
            >
              Start Free Test
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-6 mt-8">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-lg font-medium text-medical-dark hover:text-primary transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                  <Button 
                    className="bg-gradient-primary text-primary-foreground w-full"
                    onClick={() => handleTestClick('20/20 Vision Test Online')}
                  >
                    Start Free Test
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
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
    </header>
  );
};

export default Header;