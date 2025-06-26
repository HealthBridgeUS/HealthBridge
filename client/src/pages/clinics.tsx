import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LayoutGrid, MapPin, Plus } from "lucide-react";
import GlassButton from "@/components/GlassButton";
import ClinicCard from "@/components/ClinicCard";
import ClinicMap from "@/components/ClinicMap";
import AddClinicForm from "@/components/AddClinicForm";
import type { Clinic } from "@shared/schema";
import { useTranslation } from "react-i18next";

export default function Clinics() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedInsurance, setSelectedInsurance] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [addClinicOpen, setAddClinicOpen] = useState(false);

  const { data: clinics, isLoading, error } = useQuery<Clinic[]>({
    queryKey: ['/api/clinics'],
    retry: 1,
    staleTime: 30000,
  });

  const filteredClinics = clinics?.filter((clinic) => {
    const matchesSearch = clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clinic.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "all" || clinic.specialties.includes(selectedSpecialty);
    const matchesType = selectedType === "all" || clinic.type === selectedType;
    const matchesInsurance = selectedInsurance === "all" || clinic.acceptedInsurance.includes(selectedInsurance);
    const matchesPrice = clinic.services.some(service => service.fee <= maxPrice);
    return matchesSearch && matchesSpecialty && matchesType && matchesInsurance && matchesPrice;
  });

  const specialties = Array.from(
    new Set(clinics?.flatMap((clinic) => clinic.specialties.filter(Boolean)) || [])
  ).sort();

  const types = Array.from(
    new Set(clinics?.map((clinic) => clinic.type).filter(Boolean) || [])
  ).sort();

  const insuranceProviders = Array.from(
    new Set(clinics?.flatMap((clinic) => clinic.acceptedInsurance.filter(Boolean)) || [])
  ).sort();

  if (error) {
    console.error("Error loading clinics:", error);
    return (
      <div className="p-4">
        <p className="text-red-500">{t("Error loading clinics. Please try again later.")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-4">{t("Find a Clinic")}</h1>
          <p className="text-lg text-muted-foreground">
            {t("Locate affordable healthcare providers in your area")}
          </p>
        </div>
        <Dialog open={addClinicOpen} onOpenChange={setAddClinicOpen}>
          <DialogTrigger asChild>
            <GlassButton>
              <Plus className="h-4 w-4 mr-2" />
              {t("Add Clinic")}
            </GlassButton>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t("Add New Clinic")}</DialogTitle>
            </DialogHeader>
            <AddClinicForm onSuccess={() => setAddClinicOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Search")}</label>
              <Input
                placeholder={t("Search by name or location")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Specialty")}</label>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger>
                  <SelectValue placeholder={t("All Specialties")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("All Specialties")}</SelectItem>
                  {specialties.map((specialty) => (
                    specialty && <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Clinic Type")}</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder={t("All Types")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("All Types")}</SelectItem>
                  {types.map((type) => (
                    type && <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Insurance")}</label>
              <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
                <SelectTrigger>
                  <SelectValue placeholder={t("All Insurance")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("All Insurance")}</SelectItem>
                  {insuranceProviders.map((insurance) => (
                    insurance && <SelectItem key={insurance} value={insurance}>
                      {insurance}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Max Price")}: ${maxPrice}</label>
              <Slider
                value={[maxPrice]}
                onValueChange={(value) => setMaxPrice(value[0])}
                max={100}
                step={5}
                className="py-4"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="grid">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-muted-foreground">
            {filteredClinics?.length || 0} {t("clinics found")}
          </div>
          <TabsList>
            <TabsTrigger value="grid">
              <LayoutGrid className="h-4 w-4 mr-2" />
              {t("Grid View")}
            </TabsTrigger>
            <TabsTrigger value="map">
              <MapPin className="h-4 w-4 mr-2" />
              {t("Map View")}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="grid">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <Card key={n} className="h-[300px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClinics?.map((clinic) => (
                <ClinicCard key={clinic.id} clinic={clinic} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="map">
          {filteredClinics && <ClinicMap clinics={filteredClinics} />}
        </TabsContent>
      </Tabs>
    </div>
  );
}