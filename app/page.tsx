'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Landmark,
  FileText,
  GraduationCap,
  Phone,
  MessageSquareWarning,
  BarChart3,
  Users,
  TreePine,
  School,
  Building2,
  Droplets,
  Heart,
  Megaphone,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function HomePage() {
  const { t } = useLanguage();
  const h = t.home;



  const quickServices = [
    { name: t.nav.schemes, href: '/schemes', icon: Landmark, color: 'bg-green-500' },
    { name: t.nav.services, href: '/services', icon: FileText, color: 'bg-blue-500' },
    { name: t.nav.digitalLiteracy, href: '/digital-literacy', icon: GraduationCap, color: 'bg-orange-500' },
    { name: t.nav.emergency, href: '/emergency', icon: Phone, color: 'bg-rose-500' },
    { name: t.nav.dashboard, href: '/dashboard', icon: BarChart3, color: 'bg-teal-500' },
  ];

  const villageStats = [
    { stat: '5113+', label: h.population, icon: Users },
    { stat: '7', label: h.schools, icon: School },
    { stat: '1', label: h.healthCenters, icon: Heart },
    { stat: '3', label: h.waterTanks, icon: Droplets },
    { stat: '3', label: h.anganwadiCenters, icon: Building2 },
    { stat: '0', label: h.greenPatches, icon: TreePine },
  ];

  const features = [
    { title: h.feature1Title, description: h.feature1Desc, icon: Landmark },
    { title: h.feature2Title, description: h.feature2Desc, icon: FileText },
    { title: h.feature3Title, description: h.feature3Desc, icon: GraduationCap },
    { title: h.feature4Title, description: h.feature4Desc, icon: MessageSquareWarning },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('/rakshewadi-gp.png')] bg-cover bg-center opacity-30" />
        <div className="relative container mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-28">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              {h.badge}
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6">
              {h.heroTitle}
            </h1>
            <p className="text-base sm:text-lg md:text-xl opacity-90 mb-6 sm:mb-8 max-w-2xl">
              {h.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/schemes">
                  {h.exploreSchemes}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10" asChild>
                <Link href="/services">
                  {h.publicServices}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">{h.quickServices}</h2>
            <p className="text-sm sm:text-base text-muted-foreground">{h.quickServicesDesc}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {quickServices.map((service) => (
              <Link key={service.name} href={service.href}>
                <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
                  <CardContent className="flex flex-col items-center p-4 sm:p-6 text-center">
                    <div className={`rounded-full p-3 sm:p-4 ${service.color} text-white mb-3 sm:mb-4`}>
                      <service.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span className="font-medium text-xs sm:text-sm">{service.name}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">{h.villageGlance}</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              {h.villageGlanceDesc}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
            {villageStats.map((item) => (
              <Card key={item.label} className="text-center">
                <CardContent className="pt-4 sm:pt-6">
                  <item.icon className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 sm:mb-3 text-primary" />
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">{item.stat}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">{h.whatWeOffer}</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              {h.whatWeOfferDesc}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="group transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="rounded-lg bg-primary/10 p-3 w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">{h.needHelp}</h2>
          <p className="text-base sm:text-lg opacity-90 mb-6 sm:mb-8 max-w-2xl mx-auto">
            {h.needHelpDesc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
              <Link href="/emergency">
                <Phone className="mr-2 h-5 w-5" />
                {h.emergencyContacts}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-primary-foreground/30 hover:bg-primary-foreground/10" asChild>
              <Link href="/about">
                <Users className="mr-2 h-5 w-5" />
                {h.aboutPanchayat}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-secondary/10 to-accent/10 border-secondary/20">
            <CardContent className="py-6 px-4 sm:py-8 sm:px-6 md:px-12">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-16 w-16 text-secondary" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-2">{h.digitalLiteracyProgram}</h3>
                  <p className="text-muted-foreground mb-4 max-w-xl">
                    {h.digitalLiteracyDesc}
                  </p>
                  <Button asChild>
                    <Link href="/digital-literacy">
                      {h.learnMore}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
