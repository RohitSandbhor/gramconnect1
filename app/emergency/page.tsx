'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Building2,
  Shield,
  Heart,
  Flame,
  Ambulance,
  Zap,
  Phone,
  Clock,
  MapPin,
  User,
  Mail,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function EmergencyContactsPage() {
  const { t } = useLanguage();
  const e = t.emergency;

  const emergencyContacts = [
    {
      category: e.catPanchayat,
      contacts: [
        {
          name: e.c1Name,
          phone: '+91 9273170970',
          description: e.c1Desc,
          icon: Building2,
          color: 'bg-primary',
          hours: e.c1Hours,
        },
        {
          name: e.c2Name,
          phone: '+91 9881716113',
          description: e.c2Desc,
          icon: User,
          color: 'bg-secondary',
          hours: e.c2Hours,
        },
       
      ],
    },
    {
      category: e.catEmergency,
      contacts: [
        {
          name: e.c4Name,
          phone: '100',
          description: e.c4Desc,
          icon: Shield,
          color: 'bg-blue-600',
          hours: '24 Hours',
        },
        {
          name: e.c5Name,
          phone: '108',
          description: e.c5Desc,
          icon: Ambulance,
          color: 'bg-red-600',
          hours: '24 Hours',
        },
        {
          name: e.c6Name,
          phone: '101',
          description: e.c6Desc,
          icon: Flame,
          color: 'bg-orange-600',
          hours: '24 Hours',
        },
      ],
    },
    {
      category: e.catHealth,
      contacts: [
        {
          name: e.c7Name,
          phone: '02135-222578',
          description: e.c7Desc,
          icon: Heart,
          color: 'bg-rose-600',
          hours: e.c7Hours,
        },
        {
          name: e.c8Name,
          phone: '020-29700071',
          description: e.c8Desc,
          icon: Heart,
          color: 'bg-rose-500',
          hours: '24 Hours',
        },
        {
          name: e.c9Name,
          phone: '1098',
          description: e.c9Desc,
          icon: Heart,
          color: 'bg-pink-600',
          hours: '24 Hours',
        },
      ],
    },
    {
      category: e.catUtilities,
      contacts: [
        {
          name: e.c10Name,
          phone: '1912',
          description: e.c10Desc,
          icon: Zap,
          color: 'bg-yellow-500',
          hours: '24 Hours',
        },
        {
          name: e.c11Name,
          phone: '02135-222090',
          description: e.c11Desc,
          icon: Building2,
          color: 'bg-cyan-600',
          hours: e.c11Hours,
        },
      ],
    },
  ];

  const helplines = [
    { name: e.hWomen, phone: '181', color: 'bg-pink-500' },
    { name: e.hCyber, phone: '1930', color: 'bg-purple-500' },
    { name: e.hSenior, phone: '14567', color: 'bg-teal-500' },
    { name: e.hChild, phone: '1098', color: 'bg-orange-500' },
    { name: e.hMental, phone: '9152987821', color: 'bg-green-500' },
    { name: e.hFarmer, phone: '1800-180-1551', color: 'bg-lime-500' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{e.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {e.desc}
        </p>
      </div>

      <div className="grid gap-6 mb-12">
        {emergencyContacts.map((section) => (
          <div key={section.category}>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              {section.category}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.contacts.map((contact) => (
                <Card key={contact.name} className="transition-all hover:shadow-md">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className={`rounded-lg p-3 ${contact.color} text-white shrink-0`}>
                        <contact.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{contact.name}</h3>
                        <p className="text-xl sm:text-2xl font-bold text-primary mb-1 break-all">{contact.phone}</p>
                        <p className="text-sm text-muted-foreground mb-2">{contact.description}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 shrink-0" />
                          {contact.hours}
                        </div>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-4"
                      onClick={() => window.location.href = `tel:${contact.phone.replace(/\s/g, '')}`}
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      {e.callNow}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">{e.nationalHelplines}</h2>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {helplines.map((helpline) => (
            <Card
              key={helpline.name}
              className="cursor-pointer transition-all hover:shadow-md min-h-[44px]"
              onClick={() => window.location.href = `tel:${helpline.phone}`}
            >
              <CardContent className="pt-4 pb-4 text-center">
                <div className={`inline-flex rounded-lg p-2 ${helpline.color} text-white mb-2`}>
                  <Phone className="h-4 w-4" />
                </div>
                <div className="font-semibold text-sm mb-1">{helpline.name}</div>
                <div className="text-lg font-bold text-primary">{helpline.phone}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
        <CardContent className="py-6">
          <div className="text-center">
            <h3 className="font-bold text-xl text-red-700 dark:text-red-400 mb-4">
              {e.inCaseEmergency}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-xl mx-auto">
              {e.emergencyDesc}
            </p>
            <Button
              size="lg"
              variant="destructive"
              className="gap-2"
              onClick={() => window.location.href = 'tel:108'}
            >
              <Phone className="h-5 w-5" />
              {e.dial108}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            {e.locationDirections}
          </CardTitle>
          <CardDescription>
            {e.locationDesc}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-1 shrink-0" />
                <div className="text-sm">
                  <strong>{e.gramPanchayatOffice}</strong><br />
                  {e.officeAddress}<br />
                  {e.officeState}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <strong>{e.officeTimings}</strong><br />
                  {e.officeHours}<br />
                  <span className="text-muted-foreground">{e.officeClosed}</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <strong>{e.email}</strong><br />
                  panchayat@gramconnect.gov.in
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-sm">
                  <strong>{e.supportNumbers}</strong><br />
                  {e.tollFree}<br />
                  {e.directOffice}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
