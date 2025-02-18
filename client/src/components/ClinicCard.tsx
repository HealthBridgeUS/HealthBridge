import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClinicReviews from "./ClinicReviews";
import type { Clinic } from "@shared/schema";

interface ClinicCardProps {
  clinic: Clinic;
}

export default function ClinicCard({ clinic }: ClinicCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{clinic.name}</CardTitle>
        <div className="flex gap-2 mt-2 flex-wrap">
          {clinic.specialties.map((specialty) => (
            <Badge key={specialty} variant="secondary">
              {specialty}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="info">
          <TabsList className="mb-4">
            <TabsTrigger value="info">Information</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="info">
            <div className="space-y-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <span>{clinic.location.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span>{clinic.contact}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">Accepted Insurance</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {clinic.acceptedInsurance.map((insurance) => (
                    <Badge key={insurance} variant="outline">
                      {insurance}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Services</h4>
                <ul className="space-y-1">
                  {clinic.services.map((service) => (
                    <li key={service.service} className="flex justify-between">
                      <span>{service.service}</span>
                      <span className="font-medium">${service.fee}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <ClinicReviews clinicId={clinic.id} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}