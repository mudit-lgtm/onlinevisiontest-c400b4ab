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

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const visionTestLinks = [
    { name: "20/20 Vision Test", hash: "#2020-vision-test" },
    { name: "Color Vision Test", hash: "#color-vision-test" },
    { name: "Peripheral Vision Test", hash: "#peripheral-vision-test" },
    { name: "DMV Vision Test", hash: "#dmv-vision-test" },
    { name: "Prescription Test", hash: "#prescription-vision-test" },
    { name: "Near Vision Test", hash: "#near-vision-test" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Test", hash: "#illinois-dmv-vision-test" },
    { name: "Florida DMV Test", hash: "#florida-dmv-vision-test" },
    { name: "California DMV Test", hash: "#california-dmv-vision-test" },
    { name: "Texas DMV Test", hash: "#texas-dmv-vision-test" },
    { name: "New York DMV Test", hash: "#ny-dmv-vision-test" },
    { name: "North Carolina DMV Test", hash: "#nc-dmv-vision-test" },
    { name: "South Carolina DMV Test", hash: "#sc-dmv-vision-test" },
    { name: "Minnesota DMV Test", hash: "#mn-dmv-vision-test" },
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
                  <DropdownMenuItem key={test.name} asChild className="cursor-pointer">
                    <a href={test.hash}>{test.name}</a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  State DMV Tests
                </DropdownMenuItem>
                {dmvTestLinks.map((test) => (
                  <DropdownMenuItem key={test.name} asChild className="cursor-pointer pl-4">
                    <a href={test.hash}>{test.name}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button 
              className="bg-gradient-primary text-primary-foreground hover:shadow-hover transition-all duration-300"
              asChild
            >
              <a href="#dmv-vision-test">Start Free Test</a>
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
                        <a
                          key={test.name}
                          href={test.hash}
                          onClick={() => setIsOpen(false)}
                          className="text-left text-medical-dark hover:text-primary transition-colors"
                        >
                          {test.name}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Mobile DMV Tests */}
                  <div className="border-t pt-4">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">State DMV Tests</p>
                    <div className="flex flex-col space-y-3">
                      {dmvTestLinks.map((test) => (
                        <a
                          key={test.name}
                          href={test.hash}
                          onClick={() => setIsOpen(false)}
                          className="text-left text-medical-dark hover:text-primary transition-colors"
                        >
                          {test.name}
                        </a>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="bg-gradient-primary text-primary-foreground w-full"
                    asChild
                  >
                    <a href="#dmv-vision-test" onClick={() => setIsOpen(false)}>Start Free Test</a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
