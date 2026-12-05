import { useState } from "react";
import { Link } from "react-router-dom";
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
    { name: "20/20 Vision Test", hash: "/2020-vision-test" },
    { name: "Color Vision Test", hash: "/color-vision-test" },
    { name: "Peripheral Vision Test", hash: "/peripheral-vision-test" },
    { name: "DMV Vision Test", hash: "/dmv-vision-test" },
    { name: "Prescription Test", hash: "/prescription-vision-test" },
    { name: "Near Vision Test", hash: "/near-vision-test" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Test", hash: "/illinois-dmv-vision-test" },
    { name: "Florida DMV Test", hash: "/florida-dmv-vision-test" },
    { name: "California DMV Test", hash: "/california-dmv-vision-test" },
    { name: "Texas DMV Test", hash: "/texas-dmv-vision-test" },
    { name: "New York DMV Test", hash: "/ny-dmv-vision-test" },
    { name: "North Carolina DMV Test", hash: "/nc-dmv-vision-test" },
    { name: "South Carolina DMV Test", hash: "/sc-dmv-vision-test" },
    { name: "Minnesota DMV Test", hash: "/mn-dmv-vision-test" },
  ];

  const navigation = [
    { name: "Home", href: "/" },
    { name: "DMV Test", href: "/dmv-vision-test" },
    { name: "20/20 Test", href: "/2020-vision-test" },
    { name: "Color Test", href: "/color-vision-test" },
    { name: "Peripheral", href: "/peripheral-vision-test" },
    { name: "About", href: "/#about" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-md border-b border-border shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-primary to-test-prescription text-primary-foreground">
        <div className="container mx-auto px-4 py-1.5">
          <div className="flex justify-between items-center text-xs">
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                <span>1-800-VISION</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3 h-3" />
                <span>info@visiontest.com</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mx-auto md:mx-0">
              <MapPin className="w-3 h-3" />
              <span>Available Nationwide | Free Vision Screening</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" aria-label="VisionTest Online — Home">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-test-prescription flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-medical-dark">VisionTest<span className="text-primary">Online</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-medical-dark hover:text-primary transition-colors duration-200 font-medium text-sm"
              >
                {item.name}
              </a>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-medical-dark hover:text-primary transition-colors duration-200 font-medium text-sm">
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
              className="bg-gradient-to-r from-primary to-test-prescription text-primary-foreground hover:opacity-90 transition-all shadow-md hover:shadow-lg"
              asChild
            >
              <a href="/dmv-vision-test">Start Free Test</a>
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] overflow-y-auto">
                <div className="flex flex-col space-y-5 mt-8">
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
                  
                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Vision Tests</p>
                    <div className="flex flex-col space-y-2.5">
                      {visionTestLinks.map((test) => (
                        <a
                          key={test.name}
                          href={test.hash}
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-medical-dark hover:text-primary transition-colors pl-2 border-l-2 border-transparent hover:border-primary"
                        >
                          {test.name}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">State DMV Tests</p>
                    <div className="flex flex-col space-y-2.5">
                      {dmvTestLinks.map((test) => (
                        <a
                          key={test.name}
                          href={test.hash}
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-medical-dark hover:text-primary transition-colors pl-2 border-l-2 border-transparent hover:border-test-dmv"
                        >
                          {test.name}
                        </a>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="bg-gradient-to-r from-primary to-test-prescription text-primary-foreground w-full"
                    asChild
                  >
                    <a href="/dmv-vision-test" onClick={() => setIsOpen(false)}>Start Free Test</a>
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
