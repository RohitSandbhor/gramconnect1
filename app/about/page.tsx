'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Users,
  Building2,
  Landmark,
  Award,
  Briefcase,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function AboutPage() {
  const { t } = useLanguage();
  const a = t.about;

  const panchayatInfo = {
    name: 'Gram Panchayat Rakshewadi',
    block: 'Vansh Industrial Services Flat No. 2 A wing',
    district: 'Pune',
    state: 'Maharashtra',
    pincode: '410505',
    established: '1966',
    wards: 7,
    households: 1192,
    population: 5113,
  };

  const officials = [
    {
      name: 'Mr. Machindra Rakshe',
      designation: a.sarpanch,
      role: a.sarpanchRole,
      phone: '+91 9881716113 ',
      email: 'machindrarakshe80@gmail.com',
      education: a.graduate,
      tenure: '2021 - Present',
      avatar: undefined,
    },
    {
      name: 'Mr. dattatraya Rakshe',
      designation: a.gramSevak,
      role: a.headclerkRole,
      phone: '+91 9273170970',
      email: 'dattatrayarakshe86@gmail.com',
      education: a.diploma,
      tenure: '2020 - Present',
      avatar: undefined,
    },
  ];

  const wardMembers = [
    { ward: `GramVikas Adhikari`, member: 'Mrs. Sagarika kadumkar', category: a.gramVikasAdhikari },
    { ward: `Head clerk`, member: 'Mr. Dattatraya Rakshe', category: a.headclerk },
    { ward: `Electrician`, member: 'Mr. Shankar Rakshe', category: a.electrician },
    { ward: `Operator`, member: 'Mr. Nitin Rakshe', category: a.operator },
    { ward: `Watersupply Employee`, member: 'Mr. Vijay Rakshe', category: a.watersupplyEmployee },
   
  ];

  const officeTimings = [
    { day: a.monSat, timing: '10:00 AM - 5:00 PM' },
    { day: a.sunday, timing: a.closed },
    { day: a.publicHolidays, timing: a.closed },
  ];

  const services = [
    a.svc1, a.svc2, a.svc3, a.svc4, a.svc5,
    a.svc6, a.svc7, a.svc8, a.svc9, a.svc10,
  ];

  const achievements = [
    { title: a.a1Title, year: '2019', description: a.a1Desc },
    { title: a.a2Title, year: '2024', description: a.a2Desc },
    { title: a.a3Title, year: '2025', description: a.a3Desc },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{a.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {a.desc}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              {a.panchayatInfo}
            </CardTitle>
            <CardDescription>
              {a.panchayatInfoDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div>
                    <div className="font-medium">{panchayatInfo.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {a.block}: {panchayatInfo.block}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {a.district}: {panchayatInfo.district}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {panchayatInfo.state} - {panchayatInfo.pincode}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{a.established}: {panchayatInfo.established}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-muted p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-primary">{panchayatInfo.wards}</div>
                  <div className="text-xs text-muted-foreground">{a.wards}</div>
                </div>
                <div className="bg-muted p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-primary">{panchayatInfo.households}</div>
                  <div className="text-xs text-muted-foreground">{a.households}</div>
                </div>
                <div className="bg-muted p-3 rounded-lg text-center col-span-2">
                  <div className="text-2xl font-bold text-primary">{panchayatInfo.population}</div>
                  <div className="text-xs text-muted-foreground">{a.population}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              {a.officeTimings}
            </CardTitle>
            <CardDescription>
              {a.officeTimingsDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {officeTimings.map((timing) => (
                <div
                  key={timing.day}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <span className="font-medium">{timing.day}</span>
                  <span className="text-sm text-muted-foreground">{timing.timing}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>{a.note}</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-center gap-2">
        <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0" />
        {a.panchayatOfficials}
      </h2>

      <div className="grid gap-6 md:grid-cols-2 mb-12">
        {officials.map((official) => (
          <Card key={official.designation} className="transition-all hover:shadow-md">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={official.avatar} />
                  <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                    {official.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-1">{official.designation}</Badge>
                  <h3 className="text-xl font-semibold">{official.name}</h3>
                  <p className="text-sm text-muted-foreground">{official.role}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${official.phone}`} className="text-primary hover:underline">
                    {official.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${official.email}`} className="text-primary hover:underline">
                    {official.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span>{a.tenure}: {official.tenure}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span>{a.education}: {official.education}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-center gap-2">
        <Landmark className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0" />
        {a.wardMembers}
      </h2>

      <Card className="mb-12">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-2">
            {wardMembers.map((ward) => (
              <div
                key={ward.ward}
                className="flex items-center justify-between gap-2 p-4 bg-muted/50 rounded-lg"
              >
                <div className="min-w-0">
                  <div className="font-semibold truncate">{ward.ward}</div>
                  <div className="text-sm truncate">{ward.member}</div>
                </div>
                <Badge variant="outline" className="shrink-0">{ward.category}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-center gap-2">
        <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0" />
        {a.servicesOffered}
      </h2>

      <Card className="mb-12">
        <CardContent className="pt-6">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm">{service}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <h2 className="text-lg sm:text-2xl font-bold mb-4 flex items-center gap-2">
        <Award className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0" />
        {a.achievements}
      </h2>

      <div className="grid gap-4 md:grid-cols-3 mb-12">
        {achievements.map((achievement) => (
          <Card key={achievement.title} className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <Badge className="mb-2">{achievement.year}</Badge>
                <h3 className="font-semibold">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {achievement.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/50">
        <CardContent className="py-8">
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">{a.connectWithUs}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {a.connectDesc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] bg-facebook rounded-lg text-white hover:opacity-90 transition-opacity"
              >
                <Facebook className="h-5 w-5" />
                {a.facebook}
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] bg-primary rounded-lg text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Users className="h-5 w-5" />
                {a.whatsapp}
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
