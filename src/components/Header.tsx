import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Eye, Phone, MapPin, Mail, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import VisionTestModal from "./VisionTestModal";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTestClick = (testTitle: string) => {
    setSelectedTest(testTitle);
    setIsModalOpen(true);
    setIsOpen(false);
  };

  const handleCloseModal = () => {
    setSelectedTest(null);
    setIsModalOpen(false);
  };

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const visionTestLinks = [
    { name: "20/20 Vision Test", hash: "#2020-vision-test", testTitle: "20/20 Vision Test Online" },
    { name: "Color Vision Test", hash: "#color-vision-test", testTitle: "Color Vision Test Online" },
    { name: "Peripheral Vision Test", hash: "#peripheral-vision-test", testTitle: "Peripheral Vision Test" },
    { name: "DMV Vision Test", hash: "#dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "Prescription Test", hash: "#prescription-vision-test", testTitle: "Prescription Vision Test" },
    { name: "Near Vision Test", hash: "#near-vision-test", testTitle: "Near Vision Test Online" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Test", hash: "#illinois-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "Florida DMV Test", hash: "#florida-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "California DMV Test", hash: "#california-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "Texas DMV Test", hash: "#texas-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "New York DMV Test", hash: "#ny-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "North Carolina DMV Test", hash: "#nc-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "South Carolina DMV Test", hash: "#sc-dmv-vision-test", testTitle: "DMV Vision Test Online" },
    { name: "Minnesota DMV Test", hash: "#mn-dmv-vision-test", testTitle: "DMV Vision Test Online" },
  ];

  const navigation = [
    { name: "Home", href: "#home" },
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
          <a href="#home" className="flex items-center space-x-2">
            <Eye className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-medical-dark">VisionTest Online</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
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
            
            {/* Vision Tests Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-medical-dark hover:text-primary transition-colors duration-200 font-medium cursor-pointer">
                <span>Vision Tests</span>
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {visionTestLinks.map((test) => (
                  <DropdownMenuItem 
                    key={test.name}
                    onClick={() => handleTestClick(test.testTitle)}
                    className="cursor-pointer"
                  >
                    {test.name}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  State DMV Tests
                </DropdownMenuItem>
                {dmvTestLinks.map((test) => (
                  <DropdownMenuItem 
                    key={test.name}
                    onClick={() => handleTestClick(test.testTitle)}
                    className="cursor-pointer pl-4"
                  >
                    {test.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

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
              <SheetContent side="right" className="w-[300px] overflow-y-auto">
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
                  
                  {/* Mobile Vision Tests */}
                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">Vision Tests</p>
                    <div className="flex flex-col space-y-3">
                      {visionTestLinks.map((test) => (
                        <button
                          key={test.name}
                          onClick={() => handleTestClick(test.testTitle)}
                          className="text-left text-medical-dark hover:text-primary transition-colors"
                        >
                          {test.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile DMV Tests */}
                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">State DMV Tests</p>
                    <div className="flex flex-col space-y-3">
                      {dmvTestLinks.map((test) => (
                        <button
                          key={test.name}
                          onClick={() => handleTestClick(test.testTitle)}
                          className="text-left text-medical-dark hover:text-primary transition-colors"
                        >
                          {test.name}
                        </button>
                      ))}
                    </div>
                  </div>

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
