import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ClipboardList, Stethoscope, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center max-w-4xl mx-auto py-12">
        <h1 className="text-4xl font-bold mb-6">Affordable Health Care Starts Here</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Explore resources, programs, and support tailored for low-income individuals and families.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/eligibility">
            <Button size="lg">Check Eligibility</Button>
          </Link>
          <Link href="/clinics">
            <Button size="lg" variant="outline">Find Clinics</Button>
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <Stethoscope className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Apply for Medicaid</h2>
            <p className="text-muted-foreground mb-4">
              See if you qualify for free or low-cost health coverage.
            </p>
            <Link href="/eligibility">
              <Button variant="link" className="p-0">Learn More →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <ClipboardList className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Find Local Clinics</h2>
            <p className="text-muted-foreground mb-4">
              Locate affordable healthcare providers in your area.
            </p>
            <Link href="/clinics">
              <Button variant="link" className="p-0">Find Clinics →</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="mb-4">
              <Users className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Insurance Options</h2>
            <p className="text-muted-foreground mb-4">
              Compare low-cost insurance plans and programs.
            </p>
            <Link href="/resources">
              <Button variant="link" className="p-0">View Options →</Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
