import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, AlertTriangle, Heart, Building2, Users, MapPin, Phone, ChevronDown, ChevronUp, Filter } from "lucide-react";
import { insuranceProviders, categories, costSharingReference, type InsuranceProvider } from "@/data/insuranceProviders";
import { useTranslation } from "react-i18next";

export default function InsuranceProviders() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showLowIncomeOnly, setShowLowIncomeOnly] = useState(false);
  const [expandedProviders, setExpandedProviders] = useState<Set<string>>(new Set());

  const filteredProviders = useMemo(() => {
    return insuranceProviders.filter((provider) => {
      const matchesSearch = 
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.states.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "all" || provider.category === selectedCategory;
      const matchesLowIncome = !showLowIncomeOnly || provider.lowIncomeOptions;

      return matchesSearch && matchesCategory && matchesLowIncome;
    });
  }, [searchQuery, selectedCategory, showLowIncomeOnly]);

  const toggleExpanded = (id: string) => {
    setExpandedProviders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "medicaid": return "bg-green-100 text-green-800";
      case "marketplace": return "bg-blue-100 text-blue-800";
      case "medicare": return "bg-purple-100 text-purple-800";
      case "bcbs": return "bg-sky-100 text-sky-800";
      case "national": return "bg-orange-100 text-orange-800";
      case "regional": return "bg-teal-100 text-teal-800";
      case "dual-eligible": return "bg-indigo-100 text-indigo-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.name : category;
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 px-4 py-8">
      <section className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">{t('Insurance Providers Directory')}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('Explore health insurance options from 50+ providers across the United States. Find plans that fit your needs and budget.')}
        </p>
      </section>

      <Card className="glass-effect border-white/30">
        <CardContent className="p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder={t('Search by provider name, state, or keyword...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
                className="rounded-full"
              >
                {cat.name}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant={showLowIncomeOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowLowIncomeOnly(!showLowIncomeOnly)}
              className="rounded-full"
            >
              <Heart className="h-4 w-4 mr-2" />
              {t('Low-Income Options Only')}
            </Button>
            <span className="text-sm text-muted-foreground">
              {t('Showing')} {filteredProviders.length} {t('of')} {insuranceProviders.length} {t('providers')}
            </span>
          </div>
        </CardContent>
      </Card>

      <section className="glass-effect rounded-2xl p-6 border border-white/30">
        <h2 className="text-xl font-semibold mb-4">{t('2025 Cost-Sharing Quick Reference')}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-medium text-green-700 mb-2">{t('Medicaid (Typical)')}</h3>
            <ul className="text-sm space-y-1">
              <li>{t('Premium')}: <strong>$0</strong></li>
              <li>{t('Primary Care')}: <strong>$0</strong></li>
              <li>{t('Specialist')}: <strong>$0</strong></li>
              <li>{t('Prescriptions')}: <strong>$0-$4</strong></li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-blue-700 mb-2">{t('ACA Marketplace')}</h3>
            <ul className="text-sm space-y-1">
              <li>{t('Out-of-Pocket Max')}: <strong>$9,450</strong></li>
              <li>{t('Bronze Deductible')}: <strong>~$7,069</strong></li>
              <li>{t('Silver Deductible')}: <strong>~$4,928</strong></li>
              <li>{t('Gold Deductible')}: <strong>~$1,434</strong></li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-purple-700 mb-2">{t('Medicare Advantage')}</h3>
            <ul className="text-sm space-y-1">
              <li>{t('Premium')}: <strong>$0-$50/mo</strong></li>
              <li>{t('Drug Cap')}: <strong>$2,000/yr</strong></li>
              <li>{t('PCP Visits')}: <strong>$0 copay</strong></li>
              <li>{t('Extras')}: {t('Dental, Vision, Hearing')}</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="space-y-4">
        {filteredProviders.map((provider) => (
          <Card 
            key={provider.id} 
            className="glass-card border-white/30 overflow-hidden transition-all duration-300 hover:shadow-lg"
          >
            <CardHeader className="pb-2">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-xl">{provider.name}</CardTitle>
                    <Badge className={getCategoryColor(provider.category)}>
                      {getCategoryLabel(provider.category)}
                    </Badge>
                    {provider.lowIncomeOptions && (
                      <Badge variant="outline" className="border-green-500 text-green-700">
                        <Heart className="h-3 w-3 mr-1" />
                        {t('Low-Income Friendly')}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">{provider.description}</p>
                </div>
                <div className="flex gap-2">
                  {provider.website && (
                    <a href={provider.website} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        {t('Website')}
                      </Button>
                    </a>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(provider.id)}
                  >
                    {expandedProviders.has(provider.id) ? (
                      <><ChevronUp className="h-4 w-4 mr-1" /> {t('Less')}</>
                    ) : (
                      <><ChevronDown className="h-4 w-4 mr-1" /> {t('More')}</>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-2">
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                {provider.members && (
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {provider.members}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {provider.states}
                </span>
              </div>

              {provider.alerts && provider.alerts.length > 0 && (
                <div className="mb-4 space-y-2">
                  {provider.alerts.map((alert, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
                      <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{alert}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mb-4">
                <h4 className="font-medium mb-2">{t('Key Features')}</h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  {provider.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-green-500 mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {expandedProviders.has(provider.id) && (
                <div className="space-y-4 pt-4 border-t border-gray-200 animate-in slide-in-from-top-2">
                  {provider.plans && provider.plans.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3">{t('Available Plans')}</h4>
                      <div className="grid gap-3">
                        {provider.plans.map((plan, idx) => (
                          <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-medium">{plan.name}</span>
                              {plan.tier && (
                                <Badge variant="secondary" className="text-xs">{plan.tier}</Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              {plan.premium && <span>{t('Premium')}: {plan.premium}</span>}
                              {plan.deductible && <span>{t('Deductible')}: {plan.deductible}</span>}
                              {plan.copays && <span>{t('Copays')}: {plan.copays}</span>}
                              {plan.bestFor && <span className="italic">{t('Best for')}: {plan.bestFor}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {provider.specialPrograms && provider.specialPrograms.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">{t('Special Programs')}</h4>
                      <div className="flex flex-wrap gap-2">
                        {provider.specialPrograms.map((program, idx) => (
                          <Badge key={idx} variant="outline">{program}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProviders.length === 0 && (
        <Card className="glass-card p-8 text-center">
          <p className="text-lg text-muted-foreground">
            {t('No providers found matching your search criteria. Try adjusting your filters.')}
          </p>
        </Card>
      )}

      <Card className="glass-effect border-blue-200 bg-blue-50/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Building2 className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">{t('Gradual Feature Rollout')}</h3>
              <p className="text-blue-800">
                {t('We are gradually rolling out this feature with more insurance providers being added regularly. If you don\'t see your insurance provider listed, please check back soon or contact us for assistance finding coverage options in your area.')}
              </p>
              <p className="text-sm text-blue-600 mt-2">
                {t('Last updated')}: January 2025 | {t('Data sources')}: Healthcare.gov, CMS, Individual carrier websites
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
