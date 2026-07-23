'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Search,
  Users,
  IndianRupee,
  Home,
  Heart,
  GraduationCap,
  Briefcase,
  Clock,
  FileText,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function SchemesPage() {
  const { t } = useLanguage();
  const s = t.schemes;
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedScheme, setSelectedScheme] = useState<number | null>(null);

  const categories = [
    { value: 'All', label: s.all },
    { value: 'Agriculture', label: s.agriculture },
    { value: 'Health', label: s.health },
    { value: 'Housing', label: s.housing },
    { value: 'Employment', label: s.employment },
    { value: 'Savings', label: s.savings },
    { value: 'Livelihood', label: s.livelihood },
  ];

  const schemes = [
    {
      id: 'pm-kisan',
      title: s.s1Title,
      shortDesc: s.s1Short,
      category: s.agriculture,
      icon: IndianRupee,
      benefit: s.s1Benefit,
      eligibility: [s.s1E1, s.s1E2, s.s1E3, s.s1E4],
      documents: [s.docAadhaar, s.docLand, s.docBank, s.docRation],
      applyUrl: 'https://pmkisan.gov.in',
      beneficiaries: '12 crore+ farmers',
    },
    {
      id: 'ayushman-bharat',
      title: s.s2Title,
      shortDesc: s.s2Short,
      category: s.health,
      icon: Heart,
      benefit: s.s2Benefit,
      eligibility: [s.s2E1, s.s2E2, s.s2E3, s.s2E4],
      documents: [s.docAadhaar, s.docRation, s.docMobile, s.docAddress],
      applyUrl: 'https://pmjay.gov.in',
      beneficiaries: '50 crore+ beneficiaries',
    },
    {
      id: 'pm-awas',
      title: s.s3Title,
      shortDesc: s.s3Short,
      category: s.housing,
      icon: Home,
      benefit: s.s3Benefit,
      eligibility: [s.s3E1, s.s3E2, s.s3E3, s.s3E4],
      documents: [s.docAadhaar, s.docLandDoc, s.docPhoto, s.docBank],
      applyUrl: 'https://pmawasgramin.nic.in',
      beneficiaries: '2.5 crore+ houses sanctioned',
    },
    {
      id: 'mgnrega',
      title: s.s4Title,
      shortDesc: s.s4Short,
      category: s.employment,
      icon: Briefcase,
      benefit: s.s4Benefit,
      eligibility: [s.s4E1, s.s4E2, s.s4E3, s.s4E4],
      documents: [s.docAadhaar, s.docVoter, s.docPhoto, s.docVillage],
      applyUrl: 'https://nrega.nic.in',
      beneficiaries: '26 crore+ job cards issued',
    },
    {
      id: 'sukanya-samriddhi',
      title: s.s5Title,
      shortDesc: s.s5Short,
      category: s.savings,
      icon: GraduationCap,
      benefit: s.s5Benefit,
      eligibility: [s.s5E1, s.s5E2, s.s5E3, s.s5E4],
      documents: [s.docBirth, s.docParentAadhaar, s.docAddress, s.docPhoto],
      applyUrl: 'https://www.india.gov.in/sukanya-samriddhi-yojna',
      beneficiaries: '3 crore+ accounts opened',
    },
    {
      id: 'pm-vishwakarma',
      title: s.s6Title,
      shortDesc: s.s6Short,
      category: s.livelihood,
      icon: Briefcase,
      benefit: s.s6Benefit,
      eligibility: [s.s6E1, s.s6E2, s.s6E3, s.s6E4],
      documents: [s.docAadhaar, s.docIdentity, s.docCraft, s.docBank],
      applyUrl: 'https://pmvishwakarma.gov.in',
      beneficiaries: '5 lakh+ beneficiaries',
    },
  ];

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = scheme.title.toLowerCase().includes(search.toLowerCase()) ||
      scheme.shortDesc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selected = selectedScheme !== null ? schemes[selectedScheme] : null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{s.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {s.desc}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={s.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder={s.category} />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSchemes.map((scheme, idx) => (
          <Card key={scheme.id} className="flex flex-col transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-lg bg-primary/10 p-2">
                  <scheme.icon className="h-6 w-6 text-primary" />
                </div>
                <Badge variant="secondary">{scheme.category}</Badge>
              </div>
              <CardTitle className="text-xl mt-4">{scheme.title}</CardTitle>
              <CardDescription>{scheme.shortDesc}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 shrink-0" />
                  <span className="text-sm"><strong>{s.benefit}:</strong> {scheme.benefit}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
                  <span className="text-sm text-muted-foreground">{scheme.beneficiaries}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2 sm:gap-2">
              <Button
                variant="outline"
                className="w-full sm:flex-1"
                onClick={() => setSelectedScheme(idx)}
              >
                <FileText className="mr-2 h-4 w-4" />
                {s.details}
              </Button>
              <Button
                className="w-full sm:flex-1"
                onClick={() => window.open(scheme.applyUrl, '_blank')}
              >
                {s.applyNow}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{s.noSchemes}</p>
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={() => setSelectedScheme(null)}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-left">
              {selected && (
                <span className="rounded-lg bg-primary/10 p-2 shrink-0">
                  <selected.icon className="h-5 w-5 text-primary" />
                </span>
              )}
              <span className="min-w-0">{selected?.title}</span>
            </DialogTitle>
            <DialogDescription>{selected?.shortDesc}</DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  {s.benefits}
                </h4>
                <p className="text-sm text-muted-foreground">{selected.benefit}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  {s.eligibility}
                </h4>
                <ul className="space-y-1">
                  {selected.eligibility.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  {s.requiredDocuments}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.documents.map((doc, idx) => (
                    <Badge key={idx} variant="outline">{doc}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                <Clock className="h-4 w-4" />
                <span><strong>{s.coverage}:</strong> {selected.beneficiaries}</span>
              </div>

              <Button
                className="w-full"
                onClick={() => window.open(selected.applyUrl, '_blank')}
              >
                {s.applyPortal}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
