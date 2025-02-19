import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Shield, Edit2, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import ClinicReviews from "./ClinicReviews";
import EditClinicForm from "./EditClinicForm";
import type { Clinic, ClinicChange } from "@shared/schema";

interface ClinicCardProps {
  clinic: Clinic;
}

export default function ClinicCard({ clinic }: ClinicCardProps) {
  const { t } = useTranslation();
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // Fetch pending changes for this clinic
  const { data: pendingChanges } = useQuery<ClinicChange[]>({
    queryKey: ['/api/clinic-changes', clinic.id],
    queryFn: async () => {
      const response = await fetch(`/api/clinic-changes?status=pending&clinicId=${clinic.id}`);
      if (!response.ok) throw new Error('Failed to fetch pending changes');
      return response.json();
    },
    enabled: !!clinic.id,
  });

  const hasPendingChanges = pendingChanges && pendingChanges.length > 0;

  const getVerificationBadge = () => {
    if (hasPendingChanges) {
      return (
        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
          <Clock className="h-3 w-3 mr-1" />
          {t("Changes Pending Review")}
        </Badge>
      );
    }

    switch (clinic.verificationStatus) {
      case 'verified':
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            {t("Verified")}
          </Badge>
        );
      case 'unverified':
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            <AlertCircle className="h-3 w-3 mr-1" />
            {t("Unverified")}
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
            <Clock className="h-3 w-3 mr-1" />
            {t("Pending Verification")}
          </Badge>
        );
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <CardTitle>{clinic.name}</CardTitle>
            {getVerificationBadge()}
          </div>
          <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                <Edit2 className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t("Edit Clinic")}</DialogTitle>
                <DialogDescription>
                  {t("Update the clinic's information")}. {t("All fields marked with * are required")}.
                </DialogDescription>
              </DialogHeader>
              <EditClinicForm clinic={clinic} onSuccess={() => setEditDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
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
            <TabsTrigger value="info">{t("Information")}</TabsTrigger>
            <TabsTrigger value="reviews">{t("Reviews")}</TabsTrigger>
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
                  <span className="font-semibold">{t("Accepted Insurance")}</span>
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
                <h4 className="font-semibold mb-2">{t("Services")}</h4>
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