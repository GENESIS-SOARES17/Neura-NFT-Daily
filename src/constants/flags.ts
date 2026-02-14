import { Flag } from '../types';

export const FLAGS: Flag[] = [
  // North America
  { code: 'US', name: 'United States', region: 'north-america', colors: ['#B22234', '#FFFFFF', '#3C3B6E'] },
  { code: 'CA', name: 'Canada', region: 'north-america', colors: ['#FF0000', '#FFFFFF'] },
  { code: 'MX', name: 'Mexico', region: 'north-america', colors: ['#006847', '#FFFFFF', '#CE1126'] },
  
  // South America
  { code: 'BR', name: 'Brazil', region: 'south-america', colors: ['#009739', '#FEDD00', '#012169'] },
  { code: 'AR', name: 'Argentina', region: 'south-america', colors: ['#74ACDF', '#FFFFFF', '#F6B40E'] },
  { code: 'CO', name: 'Colombia', region: 'south-america', colors: ['#FCD116', '#003893', '#CE1126'] },
  { code: 'CL', name: 'Chile', region: 'south-america', colors: ['#0039A6', '#FFFFFF', '#D52B1E'] },
  { code: 'PE', name: 'Peru', region: 'south-america', colors: ['#D91023', '#FFFFFF'] },
  { code: 'VE', name: 'Venezuela', region: 'south-america', colors: ['#FFCC00', '#00247D', '#CF142B'] },
  { code: 'EC', name: 'Ecuador', region: 'south-america', colors: ['#FFD100', '#0033A0', '#CE1126'] },
  { code: 'UY', name: 'Uruguay', region: 'south-america', colors: ['#0038A8', '#FFFFFF', '#FCD116'] },
  
  // Europe
  { code: 'GB', name: 'United Kingdom', region: 'europe', colors: ['#012169', '#FFFFFF', '#C8102E'] },
  { code: 'DE', name: 'Germany', region: 'europe', colors: ['#000000', '#DD0000', '#FFCE00'] },
  { code: 'FR', name: 'France', region: 'europe', colors: ['#002395', '#FFFFFF', '#ED2939'] },
  { code: 'IT', name: 'Italy', region: 'europe', colors: ['#009246', '#FFFFFF', '#CE2B37'] },
  { code: 'ES', name: 'Spain', region: 'europe', colors: ['#AA151B', '#F1BF00'] },
  { code: 'PT', name: 'Portugal', region: 'europe', colors: ['#006600', '#FF0000', '#FFCC00'] },
  { code: 'NL', name: 'Netherlands', region: 'europe', colors: ['#AE1C28', '#FFFFFF', '#21468B'] },
  { code: 'BE', name: 'Belgium', region: 'europe', colors: ['#000000', '#FAE042', '#ED2939'] },
  { code: 'SE', name: 'Sweden', region: 'europe', colors: ['#006AA7', '#FECC00'] },
  { code: 'NO', name: 'Norway', region: 'europe', colors: ['#BA0C2F', '#FFFFFF', '#00205B'] },
  { code: 'PL', name: 'Poland', region: 'europe', colors: ['#FFFFFF', '#DC143C'] },
  { code: 'UA', name: 'Ukraine', region: 'europe', colors: ['#0057B7', '#FFD700'] },
  { code: 'GR', name: 'Greece', region: 'europe', colors: ['#0D5EAF', '#FFFFFF'] },
  { code: 'CH', name: 'Switzerland', region: 'europe', colors: ['#FF0000', '#FFFFFF'] },
  { code: 'AT', name: 'Austria', region: 'europe', colors: ['#ED2939', '#FFFFFF'] },
  { code: 'IE', name: 'Ireland', region: 'europe', colors: ['#169B62', '#FFFFFF', '#FF883E'] },
];

export const REGIONS = [
  { id: 'north-america', name: 'North America', icon: '🌎' },
  { id: 'south-america', name: 'South America', icon: '🌎' },
  { id: 'europe', name: 'Europe', icon: '🌍' },
] as const;
