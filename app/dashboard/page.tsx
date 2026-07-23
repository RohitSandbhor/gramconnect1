'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  School,
  Heart,
  Droplets,
  Building2,
  TreePine,
  Route,
  GraduationCap,
  Home,
  Activity,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Legend,
  Tooltip,
} from 'recharts';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function DashboardPage() {
  const { t } = useLanguage();
  const d = t.dashboard;

  const populationData = [
    { category: d.age0_14, count: 2125, percentage: 25 },
    { category: d.age15_29, count: 1870, percentage: 22 },
    { category: d.age30_44, count: 1955, percentage: 23 },
    { category: d.age45_59, count: 1530, percentage: 18 },
    { category: d.age60plus, count: 1020, percentage: 12 },
  ];

  const genderData = [
    { name: d.male, value: 3255, color: 'hsl(200, 70%, 45%)' },
    { name: d.female, value: 1858, color: 'hsl(340, 70%, 50%)' },
  ];

  const infrastructureData = [
    { name: d.schools, count: 7, icon: School },
    { name: d.healthCenters, count: 1, icon: Heart },
    { name: d.anganwadi, count: 3, icon: GraduationCap },
    { name: d.waterTanks, count: 3, icon: Droplets },
    { name: d.communityHalls, count: 1, icon: Building2 },
    { name: d.parks, count: 0, icon: TreePine },
  ];

  const roadData = [
    { name: d.puccaRoads, value: 18, color: 'hsl(145, 45%, 35%)' },
    { name: d.kutchaRoads, value: 5, color: 'hsl(35, 70%, 50%)' },
    { name: d.underMaintenance, value: 1, color: 'hsl(0, 72%, 51%)' },
    { name: d.underConstruction, value: 1, color: 'hsl(200, 70%, 45%)' },
  ];

  const monthlyData = [
    { month: 'Jan', complaints: 15, resolved: 12 },
    { month: 'Feb', complaints: 22, resolved: 20 },
    { month: 'Mar', complaints: 18, resolved: 16 },
    { month: 'Apr', complaints: 25, resolved: 22 },
    { month: 'May', complaints: 30, resolved: 28 },
    { month: 'Jun', complaints: 28, resolved: 26 },
  ];

  const schemeBeneficiaries = [
    { scheme: 'PM Kisan', enrolled: 420, target: 500 },
    { scheme: 'Ayushman Bharat', enrolled: 1800, target: 2500 },
    { scheme: 'PM Awas', enrolled: 85, target: 120 },
    { scheme: 'MGNREGA', enrolled: 650, target: 800 },
  ];

  const keyStats = [
    { label: d.totalPopulation, value: '5113', icon: Users, change: '+2.3% from 2025' },
    { label: d.households, value: '1,850', icon: Home, change: 'Coverage: 100%' },
    { label: d.roadLength, value: '25 km', icon: Route, change: '18 km pucca' },
    { label: d.activeSchemes, value: '12', icon: Activity, change: '1,150 beneficiaries' },
  ];

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{d.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          {d.desc}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {keyStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{stat.change}</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-2 sm:p-3 shrink-0">
                  <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              {d.populationDistribution}
            </CardTitle>
            <CardDescription>{d.populationDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={populationData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs" />
                  <YAxis dataKey="category" type="category" width={70} className="text-xs" />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    fill="hsl(145, 45%, 35%)"
                    radius={[0, 4, 4, 0]}
                    name={d.population}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              {d.genderDistribution}
            </CardTitle>
            <CardDescription>{d.genderDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] sm:h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 sm:gap-8 mt-4">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold">3,255</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{d.male} (63.6%)</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold">1,858</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{d.female} (36.4%)</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              {d.villageInfrastructure}
            </CardTitle>
            <CardDescription>{d.villageInfraDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {infrastructureData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg bg-muted/50"
                >
                  <div className="rounded-lg bg-primary/10 p-2 shrink-0">
                    <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xl sm:text-2xl">{item.count}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground truncate">{item.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5 text-primary" />
              {d.roadInfrastructure}
            </CardTitle>
            <CardDescription>{d.roadDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[180px] sm:h-[200px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roadData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {roadData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {roadData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs sm:text-sm truncate">
                    {item.name}: {item.value} km
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              {d.complaintStatus}
            </CardTitle>
            <CardDescription>{d.complaintDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="complaints"
                    stackId="1"
                    stroke="hsl(200, 70%, 45%)"
                    fill="hsl(200, 70%, 45%)"
                    fillOpacity={0.3}
                    name="Complaints"
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stackId="2"
                    stroke="hsl(145, 45%, 35%)"
                    fill="hsl(145, 45%, 35%)"
                    fillOpacity={0.5}
                    name="Resolved"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              {d.schemeEnrollment}
            </CardTitle>
            <CardDescription>{d.schemeEnrollDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schemeBeneficiaries.map((scheme) => (
                <div key={scheme.scheme}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{scheme.scheme}</span>
                    <span className="text-sm text-muted-foreground">
                      {scheme.enrolled} / {scheme.target}
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(scheme.enrolled / scheme.target) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground text-right mt-1">
                    {Math.round((scheme.enrolled / scheme.target) * 100)}% {d.enrolled}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <CardContent className="py-6 px-4 sm:px-6">
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">
              {d.highlights}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">92%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {d.complaintResolution}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">85%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {d.schemeAwareness}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">100%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {d.aadhaarCoverage}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">78%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {d.digitalPayments}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
