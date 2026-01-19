import {
  Thermometer,
  Zap,
  Wind,
  Shield,
  LayoutDashboard,
  Bot,
  Info,
  History,
  Building2,
  Atom,
  Scale,
  ToyBrick,
} from 'lucide-react';
import type { StatusMetric, NewsItem, SettlementInfo, NavItem, Robot, UserProfile } from '@/lib/types';

export const settlementStatus: StatusMetric[] = [
  {
    label: 'Oxygen Levels',
    value: '98.7',
    unit: '%',
    icon: Wind,
    change: '0.2%',
    changeType: 'increase',
  },
  {
    label: 'Power Grid',
    value: '100',
    unit: '%',
    icon: Zap,
    change: 'Stable',
  },
  {
    label: 'Internal Temp',
    value: '21.5',
    unit: '°C',
    icon: Thermometer,
  },
  {
    label: 'Radiation Shield',
    value: '99.9',
    unit: '%',
    icon: Shield,
    change: '0.1%',
    changeType: 'decrease',
  },
];

export const newsFeed: NewsItem[] = [
  {
    id: 'news-1',
    category: 'Agriculture',
    headline: 'Hydroponics Bay 3 Reports Bumper Algae Harvest',
    content: 'The newly installed nutrient cycling system in Hydroponics Bay 3 has resulted in a record-breaking algae harvest. This surplus will significantly boost our food and oxygen reserves. A detailed report on the new system\'s efficiency is expected next week. This is a major step towards complete self-sustainability.',
    author: 'Bio-Division',
    timestamp: '3 hours ago',
    imageId: 'newsImage1',
  },
  {
    id: 'news-2',
    category: 'Maintenance',
    headline: 'Scheduled Downtime for Sector Gamma Water Reclaimer',
    content: 'Please be advised that the primary water reclaimer for residential Sector Gamma will undergo scheduled maintenance tomorrow from 08:00 to 12:00 colonial standard time. Secondary systems will remain active, but residents are advised to conserve water during this period.',
    author: 'Engineering Dept.',
    timestamp: '1 day ago',
    imageId: 'newsImage2',
  },
  {
    id: 'news-3',
    category: 'Community Event',
    headline: 'Starlight Festival Art Submissions Now Open',
    content: 'Calling all artists! The annual Starlight Festival is approaching, and we are now accepting submissions for the zero-gravity art exhibition. The theme this year is "New Horizons". Submit your digital or physical concepts to the Culture Committee by the end of the cycle.',
    author: 'Culture Committee',
    timestamp: '2 days ago',
    imageId: 'newsImage3',
  },
];

export const settlementInfo: SettlementInfo[] = [
  {
    id: 'history',
    title: 'Settlement History',
    icon: History,
    content:
      '<p>The Geode Settlement was founded in 2142 as the first self-sustaining human colony on Kepler-186f. The initial landing crew of 50 scientists and engineers, aboard the starship "Odyssey", established the primary habitat dome and life support systems over a period of two years. The name "Geode" was chosen because the settlement is built within a massive, naturally occurring cavern, providing protection from the harsh surface environment.</p><p class="mt-4">Expansion phases in 2150 and 2165 saw the addition of the agriculture and research sectors, growing the population to its current capacity.</p>',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    icon: Building2,
    content:
      '<p>The settlement is powered by a combination of geothermal vents and a solar array on the surface. All life support, including air and water, is managed through a closed-loop recycling system. The habitat is divided into three main sectors: Residential, Agricultural, and Industrial/Research. A mag-lev transit system connects all major areas of the colony.</p>',
  },
  {
    id: 'resources',
    title: 'Resources',
    icon: Atom,
    content:
      '<p>Our primary resources are managed by the Bio-Division. Food is grown in multi-level hydroponic and aeroponic farms. Water is sourced from subterranean ice deposits and is rigorously recycled. Mineral resources are mined from the surrounding cavern walls and processed on-site for construction and fabrication needs.</p>',
  },
  {
    id: 'regulations',
    title: 'Regulations',
    icon: Scale,
    content:
      '<p>All residents are bound by the Geode Charter, which outlines community guidelines and resource allocation protocols. Key regulations include mandatory participation in weekly maintenance duties, strict adherence to recycling protocols, and population growth controls managed by the Colonial Council.</p>',
  },
];

export const navItems: NavItem[] = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/meal-planner', label: 'AI Meal Planner', icon: Bot },
  { href: '/robot-control', label: 'Robot Control', icon: ToyBrick },
  { href: '/information', label: 'Settlement Info', icon: Info },
];

export const robots: Robot[] = [
  {
    id: 'unit-734',
    name: 'Rover',
    model: 'Arachnid Mk. IV',
    location: 'Sector Gamma - Habitation Block 7',
    battery: 88,
    status: 'idle',
  },
  {
    id: 'unit-219',
    name: 'Watcher',
    model: 'Oculus Sentry',
    location: 'Perimeter Wall - Section 12',
    battery: 10,
    status: 'low battery',
  },
  {
    id: 'unit-556',
    name: 'Scout',
    model: 'Pathfinder 2.0',
    location: 'Geothermal Vents - Maintenance Tunnel',
    battery: 45,
    status: 'patrolling',
  },
    {
    id: 'unit-801',
    name: 'Charger',
    model: 'Static Power Station',
    location: 'Central Plaza - Charging Bay 1',
    battery: 100,
    status: 'charging',
  },
];

export const mockUserProfile: UserProfile = {
  uid: 'test-settler-01',
  username: 'valeria',
  email: 'settler@geode.colony',
  displayName: 'Valeria',
  dietaryPreferences: 'Vegetarian',
  dietaryRestrictions: 'High-protein',
  location: 'Residential Area 5',
  age: 34,
  healthConditions: 'Stable, minor iron deficiency',
  electricityUsage: 42,
  resourceWastage: 8,
};
