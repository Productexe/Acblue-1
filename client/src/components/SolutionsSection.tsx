import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Zap, BarChart3, Settings } from "lucide-react";
import dashboardImage from "@assets/generated_images/Platform_features_dashboard_interface_d29c6456.png";
import mobileImage from "@assets/generated_images/Mobile_donation_form_interface_ed92a347.png";

export default function SolutionsSection() {
  const [activeTab, setActiveTab] = useState("express");

  const handleAction = (action: string) => {
    console.log(`${action} clicked`);
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Raise by ActBlue Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 mb-16 border border-primary/20">
          <div className="max-w-3xl">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Introducing Raise by ActBlue
            </h2>
            <p className="text-muted-foreground mb-6">
              Designed for state and local campaigns raising less than $25K, 
              <strong className="text-foreground"> Raise by ActBlue</strong> offers a simpler user experience 
              with secure, optimized essentials. Raise funds, build support, and make change happen – 
              all on a small-campaign budget.
            </p>
            <Button onClick={() => handleAction("Learn more about Raise")} data-testid="button-learn-raise">
              Learn more about Raise
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Solutions Tabs */}
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-foreground mb-12">
            Drive success with innovative solutions
          </h2>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="express" className="flex items-center space-x-2" data-testid="tab-express">
                <Zap className="h-4 w-4" />
                <span>ActBlue Express</span>
              </TabsTrigger>
              <TabsTrigger value="data" className="flex items-center space-x-2" data-testid="tab-data">
                <BarChart3 className="h-4 w-4" />
                <span>Data & reporting</span>
              </TabsTrigger>
              <TabsTrigger value="customizations" className="flex items-center space-x-2" data-testid="tab-customizations">
                <Settings className="h-4 w-4" />
                <span>Customizations</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="express">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Boost conversions</h3>
                  <p className="text-muted-foreground mb-6">
                    It's easy for you – and your donors. Donors can easily save their information 
                    for a secure, faster experience, with more than 28 million Americans giving 
                    through ActBlue since 2004.
                  </p>
                  <Button onClick={() => handleAction("Start fundraising express")} data-testid="button-start-express">
                    Start fundraising
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="relative">
                  <img 
                    src={mobileImage} 
                    alt="ActBlue Express mobile interface" 
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="data">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Seamlessly integrate</h3>
                  <p className="text-muted-foreground mb-6">
                    Easily connect your existing tools for streamlined workflows and reliable reporting.
                  </p>
                  <div className="space-y-3 mb-6">
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleAction("Data integrations")}>
                      Data integrations
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleAction("Custom reports")}>
                      Building a custom report
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleAction("Compliance")}>
                      Reporting and compliance features
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src={dashboardImage} 
                    alt="Data and reporting dashboard" 
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customizations">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Optimize and test</h3>
                  <p className="text-muted-foreground mb-6">
                    Contribution forms are customizable and mobile-optimized, so you can run A/B tests 
                    and reach your fundraising potential.
                  </p>
                  <div className="space-y-3 mb-6">
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleAction("Form customizations")}>
                      Explore form customizations
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleAction("AB testing")}>
                      A/B test on ActBlue
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src={mobileImage} 
                    alt="Mobile-optimized forms" 
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}