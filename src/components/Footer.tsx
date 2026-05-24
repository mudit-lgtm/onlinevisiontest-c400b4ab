import { Eye, Phone, Mail, MapPin, Shield, Award, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const visionTestLinks = [
    { name: "Free Online Vision Test", hash: "/2020-vision-test" },
    { name: "20/20 Vision Test Online", hash: "/2020-vision-test" },
    { name: "Color Vision Test Online", hash: "/color-vision-test" },
    { name: "DMV Vision Test Practice", hash: "/dmv-vision-test" },
    { name: "Peripheral Vision Test", hash: "/peripheral-vision-test" },
    { name: "Near Vision Test Online", hash: "/near-vision-test" },
    { name: "Reading Glasses Test", hash: "/near-vision-test" },
  ];

  const dmvTestLinks = [
    { name: "Illinois DMV Vision Test", hash: "/illinois-dmv-vision-test" },
    { name: "Florida DMV Eye Test", hash: "/florida-dmv-vision-test" },
    { name: "California DMV Vision Test", hash: "/california-dmv-vision-test" },
    { name: "Texas DMV Vision Test", hash: "/texas-dmv-vision-test" },
    { name: "NY DMV Vision Test", hash: "/ny-dmv-vision-test" },
    { name: "NC DMV Vision Test", hash: "/nc-dmv-vision-test" },
    { name: "SC DMV Vision Test", hash: "/sc-dmv-vision-test" },
    { name: "MN DMV Vision Test", hash: "/mn-dmv-vision-test" },
  ];

  const serviceLinks = [
    { name: "Vision Prescription Estimate", hash: "/prescription-vision-test" },
    { name: "Eye Test Online Free", hash: "/2020-vision-test" },
    { name: "Glaucoma Screening Test", hash: "/peripheral-vision-test" },
    { name: "Visual Acuity Test Online", hash: "/2020-vision-test" },
    { name: "Binocular Vision Test", hash: "/binocular-vision-test" },
    { name: "Visual Field Test Online", hash: "/peripheral-vision-test" },
  ];

  const authorityLinks = [
    { name: "American Academy of Ophthalmology", url: "https://www.aao.org/" },
    { name: "National Eye Institute (NIH)", url: "https://www.nei.nih.gov/" },
    { name: "American Optometric Association", url: "https://www.aoa.org/" },
    { name: "WHO - Vision", url: "https://www.who.int/health-topics/blindness-and-vision-loss" },
    { name: "Prevent Blindness", url: "https://preventblindness.org/" },
  ];

  const officialDmvLinks = [
    { name: "Illinois SOS", url: "https://www.ilsos.gov/departments/drivers/" },
    { name: "Florida HSMV", url: "https://www.flhsmv.gov/" },
    { name: "California DMV", url: "https://www.dmv.ca.gov/" },
    { name: "Texas DPS", url: "https://www.dps.texas.gov/" },
    { name: "New York DMV", url: "https://dmv.ny.gov/" },
    { name: "South Carolina DMV", url: "https://www.scdmvonline.com/" },
  ];

  return (
    <footer className="bg-gradient-to-b from-medical-dark to-[hsl(215,30%,18%)] text-primary-foreground">
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-4">
            <a href="/" className="flex items-center gap-2" aria-label="VisionTest Online — Home">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-test-prescription flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">VisionTest<span className="text-primary-glow">Online</span></span>
            </a>
            <p className="text-xs text-blue-200/70 leading-relaxed">
              Professional online vision screening using clinically-validated methodology. 
              Trusted by millions for free eye tests online.
            </p>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-trust-green" />
              <span className="text-xs text-blue-200/80">Clinically Validated & HIPAA Compliant</span>
            </div>
          </div>

          {/* Vision Tests */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-primary-glow">Vision Tests</h3>
            <ul className="space-y-1.5">
              {visionTestLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.hash} className="text-xs text-blue-200/70 hover:text-primary-glow transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* DMV Tests */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-test-dmv">DMV Practice</h3>
            <ul className="space-y-1.5">
              {dmvTestLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.hash} className="text-xs text-blue-200/70 hover:text-test-dmv transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
            <h4 className="text-[10px] font-semibold mt-3 mb-1.5 text-blue-200/50 uppercase tracking-wider">Official DMV</h4>
            <ul className="space-y-1">
              {officialDmvLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] text-blue-200/50 hover:text-primary-glow transition-colors">
                    <ExternalLink className="w-2.5 h-2.5" />{link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-test-prescription">Services</h3>
            <ul className="space-y-1.5">
              {serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.hash} className="text-xs text-blue-200/70 hover:text-test-prescription transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="contact" className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-semibold mb-3 text-test-peripheral">Contact</h3>
            <div className="space-y-2">
              {[
                { icon: Phone, text: "1-800-VISION" },
                { icon: Mail, text: "support@visiontest.com" },
                { icon: MapPin, text: "Available Nationwide" },
                { icon: Clock, text: "24/7 Online Testing" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-blue-200/70">
                  <item.icon className="w-3.5 h-3.5 text-test-peripheral" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authority References */}
        <div className="border-t border-white/10 mt-8 pt-6">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-blue-200/50">
            {authorityLinks.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary-glow transition-colors flex items-center gap-1">
                {link.name}<ExternalLink className="w-2.5 h-2.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="border-t border-white/10 mt-6 pt-6">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-xs text-blue-200/60">
            {[
              { icon: Shield, label: "Clinically Validated", color: "text-trust-green" },
              { icon: Award, label: "HIPAA Compliant", color: "text-test-dmv" },
              { icon: Shield, label: "SSL Secured", color: "text-test-peripheral" },
              { icon: Award, label: "ANSI Z80.1", color: "text-test-prescription" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/10 mt-6 pt-6">
          <div className="bg-white/5 backdrop-blur-sm p-4 rounded-xl mb-4">
            <h4 className="font-semibold text-primary-glow text-xs mb-1.5">Important Medical Disclaimer</h4>
            <p className="text-[10px] sm:text-xs text-blue-200/60 leading-relaxed">
              This online vision test is for <strong>screening and informational purposes only</strong> and does not replace 
              a comprehensive eye examination by a licensed optometrist or ophthalmologist. Results do not constitute a 
              medical diagnosis. For official prescriptions, medical treatment, or legal documentation (including DMV requirements), 
              please consult with an eye care professional.
            </p>
          </div>
          
          <div className="text-center text-[10px] sm:text-xs text-blue-200/40">
            <p>&copy; 2026 VisionTest Online. All rights reserved. | 
              <a href="#" className="hover:text-primary-glow ml-1">Privacy Policy</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Terms of Service</a> | 
              <a href="#" className="hover:text-primary-glow ml-1">Accessibility</a> |
              <a href="#" className="hover:text-primary-glow ml-1">Sitemap</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
