import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LayoutGrid, MapPin, Plus, Loader2, X } from "lucide-react";
import GlassButton from "@/components/GlassButton";
import ClinicCard from "@/components/ClinicCard";
import ClinicMap from "@/components/ClinicMap";
import AddClinicForm from "@/components/AddClinicForm";
import type { Clinic } from "@shared/schema";
import { useTranslation } from "react-i18next";

const CLINICS_PER_PAGE = 40;

// US States list for filter
const US_STATES = [
  { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" }, { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" }, { code: "CA", name: "California" }, { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" }, { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" }, { code: "HI", name: "Hawaii" }, { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" }, { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" }, { code: "KY", name: "Kentucky" }, { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" }, { code: "MD", name: "Maryland" }, { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" }, { code: "MN", name: "Minnesota" }, { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" }, { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" }, { code: "NH", name: "New Hampshire" }, { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" }, { code: "NY", name: "New York" }, { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" }, { code: "OH", name: "Ohio" }, { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" }, { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" }, { code: "SD", name: "South Dakota" }, { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" }, { code: "UT", name: "Utah" }, { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" }, { code: "WA", name: "Washington" }, { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" }
];

export default function Clinics() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedInsurance, setSelectedInsurance] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [addClinicOpen, setAddClinicOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(CLINICS_PER_PAGE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [disclaimerHidden, setDisclaimerHidden] = useState(() => localStorage.getItem("hideClinicDisclaimer") === "true");
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const { data: clinics, isLoading, error } = useQuery<Clinic[]>({
    queryKey: ['/api/clinics'],
    retry: 1,
    staleTime: 30000,
  });

  const filteredClinics = clinics?.filter((clinic) => {
    const matchesSearch = clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clinic.location.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (clinic.city && clinic.city.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesState = selectedState === "all" || clinic.state === selectedState;
    const matchesSpecialty = selectedSpecialty === "all" || clinic.specialties.includes(selectedSpecialty);
    const matchesType = selectedType === "all" || clinic.type === selectedType;
    const matchesInsurance = selectedInsurance === "all" || clinic.acceptedInsurance.includes(selectedInsurance);
    const matchesPrice = !clinic.services || clinic.services.length === 0 || clinic.services.some(service => service.fee <= maxPrice);
    return matchesSearch && matchesState && matchesSpecialty && matchesType && matchesInsurance && matchesPrice;
  });

  const visibleClinics = filteredClinics?.slice(0, visibleCount);
  const hasMore = filteredClinics && visibleCount < filteredClinics.length;

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(CLINICS_PER_PAGE);
  }, [searchTerm, selectedState, selectedSpecialty, selectedType, selectedInsurance, maxPrice]);

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + CLINICS_PER_PAGE);
      setIsLoadingMore(false);
    }, 100);
  }, [hasMore, isLoadingMore]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, loadMore]);

  // Get unique states from clinics data
  const availableStates = Array.from(
    new Set(clinics?.map((clinic) => clinic.state).filter(Boolean) || [])
  ).sort();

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
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Search")}</label>
              <Input
                placeholder={t("Search by name, city, or address")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("State")}</label>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger>
                  <SelectValue placeholder={t("All States")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">{t("All States")}</SelectItem>
                  {US_STATES.filter(s => availableStates.includes(s.code)).map((state) => (
                    <SelectItem key={state.code} value={state.code}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("Specialty")}</label>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger>
                  <SelectValue placeholder={t("All Specialties")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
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
                <SelectContent className="max-h-[300px]">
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
                <SelectContent className="max-h-[300px]">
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
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleClinics?.map((clinic) => (
                  <ClinicCard key={clinic.id} clinic={clinic} />
                ))}
              </div>
              
              {hasMore && (
                <div 
                  ref={loadMoreRef}
                  className="flex flex-col items-center justify-center py-8 gap-4"
                >
                  {isLoadingMore ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>{t("Loading more clinics...")}</span>
                    </div>
                  ) : (
                    <Button 
                      variant="outline" 
                      onClick={loadMore}
                      className="px-8"
                    >
                      {t("Load More")} ({filteredClinics!.length - visibleCount} {t("remaining")})
                    </Button>
                  )}
                </div>
              )}
              
              {!hasMore && filteredClinics && filteredClinics.length > CLINICS_PER_PAGE && (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  {t("Showing all")} {filteredClinics.length} {t("clinics")}
                </div>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="map">
          {filteredClinics && <ClinicMap clinics={filteredClinics} selectedState={selectedState} onStateChange={setSelectedState} />}
        </TabsContent>
      </Tabs>

      {/* Disclaimer */}
      {!disclaimerHidden && (
        <Card className="mt-8 border-dashed border-2 border-muted-foreground/30 relative">
          <button
            onClick={() => {
              setDisclaimerHidden(true);
              localStorage.setItem("hideClinicDisclaimer", "true");
            }}
            className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Dismiss disclaimer"
          >
            <X className="h-4 w-4" />
          </button>
          <CardContent className="pt-6 pr-8">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                <strong>{t("Note")}:</strong> {t("This clinic database is a gradual rollout feature. While we strive to include comprehensive healthcare facilities across all 50 states, our database may not include every clinic or healthcare provider in your area.")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("We currently feature hospitals, community health centers (FQHCs), specialty clinics, free clinics, tribal health centers, urgent care facilities, and more. New clinics are added regularly as we continue to expand our coverage.")}
              </p>
              <p className="text-xs text-muted-foreground italic">
                {t("If you know of a clinic that should be listed, please use the 'Add Clinic' button above to submit it for review.")}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}