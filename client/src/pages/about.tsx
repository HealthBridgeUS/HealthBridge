import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h1 className="text-4xl font-bold mb-6">About HealthBridge</h1>
        <div className="prose prose-blue max-w-none">
          <p className="text-lg text-muted-foreground">
            Our mission is to empower low-income individuals and families by providing clear, accessible, and reliable information about health benefits and insurance options. We strive to bridge the gap between those in need and the resources available to them, ensuring that everyone has the opportunity to access affordable healthcare and lead healthier lives.
          </p>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">What We Do</h2>
            <ul className="space-y-2">
              <li>Connect people with affordable healthcare options</li>
              <li>Provide guidance on insurance eligibility</li>
              <li>Help locate free and low-cost clinics</li>
              <li>Offer resources in multiple languages</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">Our Impact</h2>
            <ul className="space-y-2">
              <li>Thousands of families connected to care</li>
              <li>Network of over 100 partner clinics</li>
              <li>Resources available in multiple languages</li>
              <li>Free eligibility checks and guidance</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Our Partners</h2>
        <div className="prose prose-blue max-w-none">
          <p>
            We work closely with community health centers, nonprofit organizations, and government agencies to provide comprehensive support for those seeking affordable healthcare options.
          </p>
        </div>
      </section>
    </div>
  );
}
