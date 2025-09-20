import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import grassrootsImage from "@assets/generated_images/Grassroots_fundraising_visualization_70de8e26.png";

export default function GrassrootsSection() {
  const [count, setCount] = useState(17509525425);
  const [displayCount, setDisplayCount] = useState("17,509,525,425");

  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  // Animate counter on component mount
  useEffect(() => {
    const targetCount = 17509525425;
    const startCount = targetCount - 1000000; // Start from slightly lower
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = (targetCount - startCount) / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentCount = Math.min(startCount + (increment * currentStep), targetCount);
      setCount(currentCount);
      setDisplayCount(new Intl.NumberFormat('en-US').format(Math.round(currentCount)));
      
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Fueled by{" "}
              <span className="text-primary">grassroots donors</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              People-powered movements aren't just inspiring; they're effective. 
              We know that democracy functions best if more people participate and 
              when campaigns, organizations, and nonprofits are powered by the people they serve.
            </p>

            {/* Counter Display */}
            <div className="bg-card border border-card-border rounded-lg p-8 mb-8">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2" data-testid="text-total-raised">
                  ${displayCount}
                </div>
                <div className="text-muted-foreground font-medium">
                  Raised through ActBlue since 2004
                </div>
              </div>
              
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">28M+</div>
                  <div className="text-sm text-muted-foreground">Americans giving</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100K+</div>
                  <div className="text-sm text-muted-foreground">Organizations served</div>
                </div>
              </div>
            </div>

            <Button 
              size="lg"
              onClick={() => handleAction("Learn more about ActBlue")}
              data-testid="button-learn-about-actblue"
            >
              Learn more about ActBlue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Right side - Visualization */}
          <div className="relative">
            <div className="relative">
              <img 
                src={grassrootsImage} 
                alt="Grassroots fundraising visualization" 
                className="w-full rounded-lg"
              />
              {/* Overlay with network effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent rounded-lg"></div>
            </div>

            {/* Floating stats */}
            <div className="absolute top-4 right-4 bg-background/95 backdrop-blur rounded-lg p-4 border border-border">
              <div className="text-lg font-bold text-primary">2004-2025</div>
              <div className="text-sm text-muted-foreground">21 years strong</div>
            </div>
            
            <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur rounded-lg p-4 border border-border">
              <div className="text-lg font-bold text-primary">$1B+</div>
              <div className="text-sm text-muted-foreground">Raised in 2024</div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">A+</div>
            <div className="text-sm text-muted-foreground">Security rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">PCI</div>
            <div className="text-sm text-muted-foreground">Compliant</div>
          </div>
        </div>
      </div>
    </section>
  );
}