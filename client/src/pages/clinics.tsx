import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LayoutGrid, MapPin, Plus, Loader2, X } from "lucide-react";
import ClinicCard from "@/components/ClinicCard";
import ClinicMap from "@/components/ClinicMap";
import AddClinicForm from "@/components/AddClinicForm";
import type { Clinic } from "@shared/schema";
import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";

const CLINICS_PER_PAGE = 40;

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

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.04 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`hb-fade-up ${className}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both", animationPlayState: inView ? "running" : "paused", opacity: inView ? undefined : 0 }}
    >
      {children}
    </div>
  );
}

const filterLabelStyle = {
  fontFamily: "'Sora', sans-serif",
  fontSize: "0.75rem",
  fontWeight: 600,
  letterSpacing: "0.07em",
  textTransform: "uppercase" as const,
  color: "var(--text-secondary)",
  display: "block",
  marginBottom: "0.4rem",
};

const filterInputStyle = {
  background: "rgba(250,246,241,0.6)",
  border: "1px solid rgba(92,61,46,0.2)",
  borderRadius: "10px",
  fontFamily: "'Sora', sans-serif",
  fontSize: "0.88rem",
  color: "var(--text-primary)",
};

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

  useEffect(() => { setVisibleCount(CLINICS_PER_PAGE); }, [searchTerm, selectedState, selectedSpecialty, selectedType, selectedInsurance, maxPrice]);

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => { setVisibleCount(prev => prev + CLINICS_PER_PAGE); setIsLoadingMore(false); }, 100);
  }, [hasMore, isLoadingMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && hasMore && !isLoadingMore) loadMore(); },
      { threshold: 0.1 }
    );
    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, loadMore]);

  const availableStates = Array.from(new Set(clinics?.map((clinic) => clinic.state).filter(Boolean) || [])).sort();
  const specialties = Array.from(new Set(clinics?.flatMap((clinic) => clinic.specialties.filter(Boolean)) || [])).sort();
  const types = Array.from(new Set(clinics?.map((clinic) => clinic.type).filter(Boolean) || [])).sort();
  const insuranceProviders = Array.from(new Set(clinics?.flatMap((clinic) => clinic.acceptedInsurance.filter(Boolean)) || [])).sort();

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <div className="showcase-card sc-tilt text-center py-10">
          <p style={{ color: "#b04040", fontFamily: "'Sora', sans-serif" }}>{t("Error loading clinics. Please try again later.")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* Hero */}
      <AnimatedSection className="text-center py-10 px-4">
        <div className="sc-eyebrow mb-3">{t('Healthcare')}</div>
        <h1 className="sc-hero-title mb-5">{t("Find a Clinic")}</h1>
        <p className="sc-body mx-auto" style={{ maxWidth: 500, fontSize: "1.05rem" }}>
          {t("Locate affordable healthcare providers in your area")}
        </p>
      </AnimatedSection>

      {/* Add Clinic CTA */}
      <AnimatedSection delay={40} className="flex justify-center mb-6">
        <Dialog open={addClinicOpen} onOpenChange={setAddClinicOpen}>
          <DialogTrigger asChild>
            <button className="hb-cta-primary inline-flex">
              <Plus size={14} />
              {t("Add Clinic")}
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)" }}>
                {t("Add New Clinic")}
              </DialogTitle>
            </DialogHeader>
            <AddClinicForm onSuccess={() => setAddClinicOpen(false)} />
          </DialogContent>
        </Dialog>
      </AnimatedSection>

      {/* Filters */}
      <AnimatedSection delay={80}>
        <div className="showcase-card sc-tilt mb-6">
          <div className="sc-eyebrow mb-4">{t('Filter')}</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label style={filterLabelStyle}>{t("Search")}</label>
              <Input
                placeholder={t("Name, city, or address")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={filterInputStyle}
              />
            </div>
            <div>
              <label style={filterLabelStyle}>{t("State")}</label>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger style={filterInputStyle}>
                  <SelectValue placeholder={t("All States")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">{t("All States")}</SelectItem>
                  {US_STATES.filter(s => availableStates.includes(s.code)).map((state) => (
                    <SelectItem key={state.code} value={state.code}>{state.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label style={filterLabelStyle}>{t("Specialty")}</label>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger style={filterInputStyle}>
                  <SelectValue placeholder={t("All Specialties")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">{t("All Specialties")}</SelectItem>
                  {specialties.map((specialty) => specialty && <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label style={filterLabelStyle}>{t("Clinic Type")}</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger style={filterInputStyle}>
                  <SelectValue placeholder={t("All Types")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">{t("All Types")}</SelectItem>
                  {types.map((type) => type && <SelectItem key={type} value={type}>{type}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label style={filterLabelStyle}>{t("Insurance")}</label>
              <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
                <SelectTrigger style={filterInputStyle}>
                  <SelectValue placeholder={t("All Insurance")} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  <SelectItem value="all">{t("All Insurance")}</SelectItem>
                  {insuranceProviders.map((insurance) => insurance && <SelectItem key={insurance} value={insurance}>{insurance}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label style={filterLabelStyle}>{t("Max Price")}: ${maxPrice}</label>
              <Slider
                value={[maxPrice]}
                onValueChange={(value) => setMaxPrice(value[0])}
                max={100}
                step={5}
                className="py-4"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* View toggle + results */}
      <Tabs defaultValue="grid">
        <AnimatedSection delay={120}>
          <div className="flex items-center justify-between mb-5">
            <span className="sc-body" style={{ fontSize: "0.88rem" }}>
              {filteredClinics?.length || 0} {t("clinics found")}
            </span>
            <TabsList
              className="h-auto p-1 rounded-xl gap-1"
              style={{ background: "rgba(92,61,46,0.08)", border: "1px solid rgba(92,61,46,0.12)" }}
            >
              <TabsTrigger value="grid" className="rounded-lg px-4 py-2 text-sm font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
                <LayoutGrid size={14} className="mr-1.5" />
                {t("Grid View")}
              </TabsTrigger>
              <TabsTrigger value="map" className="rounded-lg px-4 py-2 text-sm font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
                <MapPin size={14} className="mr-1.5" />
                {t("Map View")}
              </TabsTrigger>
            </TabsList>
          </div>
        </AnimatedSection>

        <TabsContent value="grid">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div key={n} className="showcase-card" style={{ height: 280, animation: "pulse 2s infinite" }} />
              ))}
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleClinics?.map((clinic) => (
                  <ClinicCard key={clinic.id} clinic={clinic} />
                ))}
              </div>

              {hasMore && (
                <div ref={loadMoreRef} className="flex flex-col items-center justify-center py-8 gap-4">
                  {isLoadingMore ? (
                    <div className="flex items-center gap-2 sc-body">
                      <Loader2 size={18} className="animate-spin" style={{ color: "#c8956c" }} />
                      {t("Loading more clinics...")}
                    </div>
                  ) : (
                    <button
                      onClick={loadMore}
                      className="hb-cta-primary inline-flex"
                      style={{ background: "transparent", color: "#5c3d2e", border: "1.5px solid rgba(92,61,46,0.35)" }}
                    >
                      {t("Load More")} ({filteredClinics!.length - visibleCount} {t("remaining")})
                    </button>
                  )}
                </div>
              )}

              {!hasMore && filteredClinics && filteredClinics.length > CLINICS_PER_PAGE && (
                <div className="text-center py-6 sc-body" style={{ fontSize: "0.85rem" }}>
                  {t("Showing all")} {filteredClinics.length} {t("clinics")}
                </div>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="map">
          {filteredClinics && <ClinicMap clinics={filteredClinics} />}
        </TabsContent>
      </Tabs>

      {/* Disclaimer */}
      {!disclaimerHidden && (
        <AnimatedSection delay={0}>
          <div className="showcase-card mt-6 relative" style={{ border: "1px dashed rgba(92,61,46,0.25)" }}>
            <button
              onClick={() => { setDisclaimerHidden(true); localStorage.setItem("hideClinicDisclaimer", "true"); }}
              aria-label="Dismiss disclaimer"
              style={{ position: "absolute", top: "1rem", right: "1rem", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <X size={16} />
            </button>
            <div className="text-center pr-6 space-y-2">
              <p className="sc-body" style={{ fontSize: "0.85rem" }}>
                <strong style={{ color: "var(--text-primary)" }}>{t("Note")}:</strong> {t("This clinic database is a gradual rollout feature. While we strive to include comprehensive healthcare facilities across all 50 states, our database may not include every clinic or healthcare provider in your area.")}
              </p>
              <p className="sc-body" style={{ fontSize: "0.8rem" }}>
                {t("We currently feature hospitals, community health centers (FQHCs), specialty clinics, free clinics, tribal health centers, urgent care facilities, and more. New clinics are added regularly as we continue to expand our coverage.")}
              </p>
              <p className="sc-body" style={{ fontSize: "0.8rem", fontStyle: "italic" }}>
                {t("If you know of a clinic that should be listed, please use the 'Add Clinic' button above to submit it for review.")}
              </p>
            </div>
          </div>
        </AnimatedSection>
      )}
    </div>
  );
}
