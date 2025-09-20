import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Facebook, Twitter, Instagram, Link } from "lucide-react";
import footerImage from "@assets/generated_images/Platform_features_dashboard_interface_d29c6456.png";

export default function Footer() {
  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      {/* Get Started Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Digital fundraising starts here
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quick set-up with winning solutions for campaigns and organizations of all sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <ArrowRight className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Quick set-up</h3>
                <p className="text-muted-foreground mb-6">
                  Get started in minutes with our streamlined onboarding process.
                </p>
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={() => handleAction("Start fundraising footer")}
                  data-testid="button-footer-start-fundraising"
                >
                  Start fundraising
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <img 
                    src={footerImage} 
                    alt="Winning solutions" 
                    className="w-8 h-8 rounded object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Winning solutions</h3>
                <p className="text-muted-foreground mb-6">
                  Proven tools and strategies that help campaigns succeed.
                </p>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={() => handleAction("Explore solutions")}
                  data-testid="button-footer-explore-solutions"
                >
                  Explore solutions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Links */}
      <div className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company */}
            <div>
              <h4 className="font-bold text-foreground mb-4">Company</h4>
              <div className="space-y-3">
                <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-about">About ActBlue</a>
                <a href="#careers" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-careers">Careers</a>
                <a href="#press" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-press">Press</a>
                <a href="#blog" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-blog">Blog</a>
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="font-bold text-foreground mb-4">Solutions</h4>
              <div className="space-y-3">
                <a href="#federal" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-federal">Federal campaigns</a>
                <a href="#state" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-state">State & local</a>
                <a href="#political" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-political">Political orgs</a>
                <a href="#nonprofits" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-nonprofits">Nonprofits</a>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-foreground mb-4">Resources</h4>
              <div className="space-y-3">
                <a href="#support" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-support">Help Center</a>
                <a href="#guides" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-guides">Guides</a>
                <a href="#api" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-api">API docs</a>
                <a href="#status" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-status">Status</a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-bold text-foreground mb-4">Connect</h4>
              <div className="space-y-3 mb-6">
                <a href="#contact" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">Contact us</a>
                <a href="#directory" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-directory">Directory</a>
                <a href="#events" className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-events">Events</a>
              </div>
              
              {/* Social Icons */}
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" onClick={() => handleAction("Facebook")} data-testid="button-social-facebook">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleAction("Twitter")} data-testid="button-social-twitter">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleAction("Instagram")} data-testid="button-social-instagram">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleAction("Link")} data-testid="button-social-linkedin">
                  <Link className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-primary text-primary-foreground px-3 py-1 rounded-md font-bold">
                ActBlue
              </div>
              <span className="text-muted-foreground">© 2025 ActBlue. All rights reserved.</span>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-privacy">Privacy Policy</a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-terms">Terms of Service</a>
              <a href="#security" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-security">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}