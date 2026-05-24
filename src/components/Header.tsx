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

  // Primary tests surfaced directly in the top nav
  const primaryTests = [
    { name: "DMV Test", to: "/dmv-vision-test", color: "hover:text-test-dmv" },
    { name: "20/20", to: "/2020-vision-test", color: "hover:text-test-acuity" },
    { name: "Color", to: "/color-vision-test", color: "hover:text-test-color" },
    { name: "Peripheral", to: "/peripheral-vision-test", color: "hover:text-test-peripheral" },
    { name: "Prescription", to: "/prescription-vision-test", color: "hover:text-test-prescription" },
  ];

  const moreTestLinks = [
    { name: "Near / Reading Vision Test", to: "/near-vision-test" },
    { name: "Binocular Vision Test", to: "/binocular-vision-test" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Test", to: "/illinois-dmv-vision-test" },
    { name: "Florida DMV Test", to: "/florida-dmv-vision-test" },
    { name: "California DMV Test", to: "/california-dmv-vision-test" },
    { name: "Texas DMV Test", to: "/texas-dmv-vision-test" },
    { name: "New York DMV Test", to: "/ny-dmv-vision-test" },
    { name: "North Carolina DMV Test", to: "/nc-dmv-vision-test" },
    { name: "South Carolina DMV Test", to: "/sc-dmv-vision-test" },
    { name: "Minnesota DMV Test", to: "/mn-dmv-vision-test" },
  ];

  const navigation = [
    { name: "Home", href: "/" },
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
              <span>Available Nationwide | Clinically Validated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="VisionTest Online — Home">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-test-prescription flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <span className="text-base sm:text-xl font-bold text-medical-dark whitespace-nowrap">
              VisionTest<span className="text-primary">Online</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-4">
            <Link to="/" className="text-medical-dark hover:text-primary transition-colors font-medium text-sm">
              Home
            </Link>

            {primaryTests.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                className={`text-medical-dark transition-colors font-medium text-sm ${t.color}`}
              >
                {t.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-medical-dark hover:text-primary transition-colors font-medium text-sm">
                <span>More</span>
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 bg-background z-50">
                {moreTestLinks.map((t) => (
                  <DropdownMenuItem key={t.to} asChild className="cursor-pointer">
                    <Link to={t.to}>{t.name}</Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  State DMV Practice Tests
                </DropdownMenuItem>
                {dmvTestLinks.map((t) => (
                  <DropdownMenuItem key={t.to} asChild className="cursor-pointer pl-4">
                    <Link to={t.to}>{t.name}</Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="cursor-pointer">
                  <a href="/#about">About</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <a href="/#faq">FAQ</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <a href="/#contact">Contact</a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              className="bg-gradient-to-r from-primary to-test-prescription text-primary-foreground hover:opacity-90 transition-all shadow-md hover:shadow-lg"
              asChild
            >
              <Link to="/dmv-vision-test">Start Free Test</Link>
            </Button>
          </nav>

          {/* Compact nav (md–xl) — keeps About/FAQ/Contact visible */}
          <nav className="hidden md:flex xl:hidden items-center gap-4">
            {navigation.map((item) =>
              item.href.startsWith("/#") ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-medical-dark hover:text-primary transition-colors font-medium text-sm"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-medical-dark hover:text-primary transition-colors font-medium text-sm"
                >
                  {item.name}
                </Link>
              ),
            )}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-medical-dark hover:text-primary font-medium text-sm">
                <span>Tests</span>
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 bg-background z-50">
                {[...primaryTests, ...moreTestLinks].map((t) => (
                  <DropdownMenuItem key={t.to} asChild className="cursor-pointer">
                    <Link to={t.to}>{t.name}</Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  State DMV Tests
                </DropdownMenuItem>
                {dmvTestLinks.map((t) => (
                  <DropdownMenuItem key={t.to} asChild className="cursor-pointer pl-4">
                    <Link to={t.to}>{t.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] overflow-y-auto bg-background">
                <div className="flex flex-col space-y-5 mt-8">
                  {navigation.map((item) =>
                    item.href.startsWith("/#") ? (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-lg font-medium text-medical-dark hover:text-primary transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="text-lg font-medium text-medical-dark hover:text-primary transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ),
                  )}

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                      Vision Tests
                    </p>
                    <div className="flex flex-col space-y-2.5">
                      {[...primaryTests, ...moreTestLinks].map((t) => (
                        <Link
                          key={t.to}
                          to={t.to}
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-medical-dark hover:text-primary transition-colors pl-2 border-l-2 border-transparent hover:border-primary"
                        >
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                      State DMV Tests
                    </p>
                    <div className="flex flex-col space-y-2.5">
                      {dmvTestLinks.map((t) => (
                        <Link
                          key={t.to}
                          to={t.to}
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-medical-dark hover:text-primary transition-colors pl-2 border-l-2 border-transparent hover:border-test-dmv"
                        >
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="bg-gradient-to-r from-primary to-test-prescription text-primary-foreground w-full"
                    asChild
                  >
                    <Link to="/dmv-vision-test" onClick={() => setIsOpen(false)}>
                      Start Free Test
                    </Link>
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
