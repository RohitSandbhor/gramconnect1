'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  FileText,
  Droplets,
  Building2,
  Shield,
  Heart,
  Gavel,
  CreditCard,
  Wrench,
  Clock,
  IndianRupee,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function ServicesPage() {
  const { t } = useLanguage();
  const s = t.services;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  const services = [
    {
      id: 'birth-certificate',
      title: s.sv1Title,
      description: s.sv1Desc,
      icon: FileText,
      category: s.certificates,
      fee: 'Rs. 20',
      timeline: '7-14 days',
      documents: ['Hospital Birth Record', "Parent's ID Proof", 'Address Proof', 'Passport Photos'],
      steps: [
        'Fill online application form',
        'Upload required documents',
        'Pay processing fee',
        'Submit application',
        'Collect certificate from office',
      ],
      applyUrl: '#',
    },
    {
      id: 'death-certificate',
      title: s.sv2Title,
      description: s.sv2Desc,
      icon: Heart,
      category: s.certificates,
      fee: 'Rs. 20',
      timeline: '7-14 days',
      documents: ['Medical Death Certificate', "Applicant's ID Proof", "Deceased's ID Proof", 'Address Proof'],
      steps: [
        'Fill application form',
        'Attach medical certificate',
        'Submit to Panchayat office',
        'Verification by officials',
        'Certificate issued',
      ],
      applyUrl: '#',
    },
    {
      id: 'income-certificate',
      title: s.sv3Title,
      description: s.sv3Desc,
      icon: IndianRupee,
      category: s.certificates,
      fee: 'Rs. 50',
      timeline: '14-21 days',
      documents: ['Salary Slip / Income Proof', 'Aadhaar Card', 'Ration Card', 'Affidavit'],
      steps: [
        'Submit application with documents',
        'Tehsildar verification',
        'Field verification',
        'Certificate issuance',
      ],
      applyUrl: '#',
    },
    {
      id: 'caste-certificate',
      title: s.sv4Title,
      description: s.sv4Desc,
      icon: Shield,
      category: s.certificates,
      fee: 'Rs. 50',
      timeline: '14-21 days',
      documents: ["Parent's Caste Certificate", 'School Certificate', 'Aadhaar Card', 'Affidavit'],
      steps: [
        'Submit application',
        'Document verification',
        'Community verification',
        'Certificate issuance',
      ],
      applyUrl: '#',
    },
    {
      id: 'domicile-certificate',
      title: s.sv5Title,
      description: s.sv5Desc,
      icon: Building2,
      category: s.certificates,
      fee: 'Rs. 50',
      timeline: '14-21 days',
      documents: ['Address Proof (5 years)', 'School/College Certificate', 'Aadhaar Card', 'Voter ID'],
      steps: [
        'Submit application',
        'Address verification',
        'Police verification',
        'Certificate issuance',
      ],
      applyUrl: '#',
    },
    {
      id: 'water-connection',
      title: s.sv6Title,
      description: s.sv6Desc,
      icon: Droplets,
      category: s.utilities,
      fee: 'Rs. 500 - Rs. 2000',
      timeline: '21-30 days',
      documents: ['Property Documents', 'Address Proof', 'Aadhaar Card', 'Passport Photo'],
      steps: [
        'Submit application',
        'Pay connection fee',
        'Site inspection',
        'Pipeline installation',
        'Connection activation',
      ],
      applyUrl: '#',
    },
    {
      id: 'property-tax',
      title: s.sv7Title,
      description: s.sv7Desc,
      icon: CreditCard,
      category: s.tax,
      fee: 'Based on property value',
      timeline: 'Instant',
      documents: ['Property ID', 'Previous Tax Receipt', 'Aadhaar Card'],
      steps: [
        'Enter Property ID',
        'Verify property details',
        'Calculate tax amount',
        'Pay online',
        'Download receipt',
      ],
      applyUrl: '#',
    },
    {
      id: 'complaint-registration',
      title: s.sv8Title,
      description: s.sv8Desc,
      icon: Wrench,
      category: s.grievance,
      fee: 'Free',
      timeline: '7-30 days',
      documents: ['Description of Issue', 'Location', 'Photos (if any)', 'Aadhaar Card'],
      steps: [
        'Submit complaint',
        'Receive tracking number',
        'Issue assignment',
        'Status updates',
        'Resolution',
      ],
      applyUrl: '/complaint',
    },
    {
      id: 'land-record',
      title: s.sv9Title,
      description: s.sv9Desc,
      icon: Gavel,
      category: s.land,
      fee: 'Rs. 15',
      timeline: 'Instant - 3 days',
      documents: ['Survey Number', 'Land Owner Name', 'Aadhaar Card'],
      steps: [
        'Enter survey number',
        'Verify land details',
        'Pay fee',
        'Download 7-12 extract',
      ],
      applyUrl: '#',
    },
  ];

  const categories = [s.all, s.certificates, s.utilities, s.tax, s.grievance, s.land];

  const filteredServices = services.filter(
    (service) => selectedCategory === s.all || service.category === selectedCategory
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{s.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {s.desc}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((cat) => (
          <Badge
            key={cat}
            variant={selectedCategory === cat ? 'default' : 'outline'}
            className="cursor-pointer px-4 py-2"
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => (
          <Card key={service.id} className="flex flex-col transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-lg bg-accent/10 p-2">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <Badge variant="secondary">{service.category}</Badge>
              </div>
              <CardTitle className="text-xl mt-4">{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />
                  <span><strong>{s.fee}:</strong> {service.fee}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span><strong>{s.timeline}:</strong> {service.timeline}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2 sm:gap-2">
              <Button
                variant="outline"
                className="w-full sm:flex-1"
                onClick={() => setSelectedService(service)}
              >
                {s.viewInfo}
              </Button>
              <Button
                className="w-full sm:flex-1"
                onClick={() => {
                  if (service.applyUrl.startsWith('/')) {
                    window.location.href = service.applyUrl;
                  } else {
                    setSelectedService(service);
                  }
                }}
              >
                {s.apply}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedService && (
                <span className="rounded-lg bg-accent/10 p-2">
                  <selectedService.icon className="h-5 w-5 text-accent" />
                </span>
              )}
              {selectedService?.title}
            </DialogTitle>
            <DialogDescription>{selectedService?.description}</DialogDescription>
          </DialogHeader>
          {selectedService && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-3 rounded-lg">
                  <div className="text-sm text-muted-foreground">{s.fee}</div>
                  <div className="font-semibold">{selectedService.fee}</div>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="text-sm text-muted-foreground">{s.timeline}</div>
                  <div className="font-semibold">{selectedService.timeline}</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">{s.requiredDocuments}</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.documents.map((doc, idx) => (
                    <Badge key={idx} variant="outline">{doc}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">{s.applicationProcess}</h4>
                <div className="space-y-2">
                  {selectedService.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium shrink-0">
                        {idx + 1}
                      </div>
                      <span className="text-sm pt-1">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                className="w-full"
                onClick={() => {
                  if (selectedService.applyUrl.startsWith('/')) {
                    window.location.href = selectedService.applyUrl;
                  } else {
                    window.open(selectedService.applyUrl, '_blank');
                  }
                }}
              >
                {s.applyNow}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Card className="mt-8 sm:mt-12 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <CardContent className="py-6 px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h3 className="font-semibold text-lg">{s.helpTitle}</h3>
              <p className="text-sm text-muted-foreground">
                {s.helpDesc}
              </p>
            </div>
            <Button asChild className="w-full sm:w-auto">
              <a href="/about">
                {s.contactOffice}
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
