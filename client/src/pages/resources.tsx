import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, FileText, Heart, PiggyBank } from "lucide-react";

export default function Resources() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Healthcare Resources</h1>

      <Tabs defaultValue="insurance" className="space-y-6">
        <TabsList>
          <TabsTrigger value="insurance">Insurance Options</TabsTrigger>
          <TabsTrigger value="providers">Healthcare Providers</TabsTrigger>
          <TabsTrigger value="financial">Financial Assistance</TabsTrigger>
        </TabsList>

        <TabsContent value="insurance">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Medicaid & CHIP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Government programs providing free or low-cost health coverage to eligible individuals and families.
                </p>
                <ul className="space-y-2">
                  <li>• Coverage for essential health benefits</li>
                  <li>• No or low monthly premiums</li>
                  <li>• Income-based eligibility</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  ACA Marketplace Plans
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Health insurance plans available through the Health Insurance Marketplace with potential premium tax credits.
                </p>
                <ul className="space-y-2">
                  <li>• Subsidized premiums based on income</li>
                  <li>• Guaranteed coverage for pre-existing conditions</li>
                  <li>• Choice of coverage levels</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="providers">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Community Health Centers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Federally qualified health centers providing care on a sliding fee scale.
                </p>
                <ul className="mt-4 space-y-2">
                  <li>• Primary care services</li>
                  <li>• Mental health services</li>
                  <li>• Dental care</li>
                  <li>• Sliding scale fees based on income</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PiggyBank className="h-5 w-5 text-primary" />
                  Financial Assistance Programs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Various programs to help with medical costs and prescriptions.
                </p>
                <ul className="space-y-2">
                  <li>• Hospital financial assistance programs</li>
                  <li>• Prescription assistance programs</li>
                  <li>• Payment plans and sliding scale fees</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
