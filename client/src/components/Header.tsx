import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
    console.log("Dark mode toggled:", !isDark);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log("Mobile menu toggled:", !isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-md font-bold text-xl">
              ActBlue
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#solutions" className="text-foreground hover:text-primary transition-colors" data-testid="link-solutions">Solutions</a>
            <a href="#resources" className="text-foreground hover:text-primary transition-colors" data-testid="link-resources">Resources</a>
            <a href="#support" className="text-foreground hover:text-primary transition-colors" data-testid="link-support">Support</a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-about">About</a>
            <a href="#signin" className="text-foreground hover:text-primary transition-colors" data-testid="link-signin">Sign in</a>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            <Button 
              className="hidden lg:flex" 
              data-testid="button-start-fundraising"
              onClick={() => console.log("Start fundraising clicked")}
            >
              Start fundraising
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={toggleMenu}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-3">
              <a href="#solutions" className="text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-link-solutions">Solutions</a>
              <a href="#resources" className="text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-link-resources">Resources</a>
              <a href="#support" className="text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-link-support">Support</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-link-about">About</a>
              <a href="#signin" className="text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-link-signin">Sign in</a>
              <Button className="w-full mt-4" data-testid="mobile-button-start-fundraising">
                Start fundraising
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}