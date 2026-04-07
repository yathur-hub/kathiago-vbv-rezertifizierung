export interface Module {
  id: string;
  name: string;
  price: number;
  availability: string;
}

export const VBV_MODULES: Module[] = [
  { id: 'gen', name: 'Generelle Fähigkeit', price: 400, availability: '2 Monate' },
  { id: 'kk', name: 'Krankenkassen', price: 200, availability: '2 Monate' },
  { id: 'nl', name: 'Nicht Leben', price: 200, availability: '2 Monate' },
  { id: 'l', name: 'Leben', price: 400, availability: '2 Monate' },
];

export const BUNDLE_PRICE = 590;
export const FULL_PRICE = 1200;
export const BUNDLE_AVAILABILITY = '6 Monate';

export const BUND_SALARY_DATA = [
  { profession: "Automechaniker", median: 5800 },
  { profession: "Bäcker/Konditor", median: 4500 },
  { profession: "Baugewerbe (Hilfsarbeiter)", median: 5200 },
  { profession: "Callcenter Agent", median: 4700 },
  { profession: "Coiffeur/-euse", median: 4000 },
  { profession: "Dentalassistent/in", median: 4800 },
  { profession: "Detailhandelsfachmann/-frau", median: 4900 },
  { profession: "Elektriker", median: 5900 },
  { profession: "Fachmann/-frau Betreuung (FaBe)", median: 5200 },
  { profession: "Fachmann/-frau Gesundheit (FaGe)", median: 5400 },
  { profession: "Fitnessinstruktor", median: 4500 },
  { profession: "Florist/in", median: 4300 },
  { profession: "Gärtner", median: 5100 },
  { profession: "Gastronomie / Service", median: 4400 },
  { profession: "Handwerker (EFZ)", median: 5600 },
  { profession: "Informatiker (Einstieg)", median: 6200 },
  { profession: "Koch/Köchin", median: 4600 },
  { profession: "KV-Angestellte/r (Einstieg)", median: 5800 },
  { profession: "Landwirt", median: 4900 },
  { profession: "Lehrer/in (Primar)", median: 7200 },
  { profession: "Logistik / Lager", median: 5000 },
  { profession: "Maler/Gipser", median: 5300 },
  { profession: "Med. Praxisassistent/in (MPA)", median: 5100 },
  { profession: "Pflegefachmann/-frau (HF)", median: 6500 },
  { profession: "Pharma-Assistent/in", median: 5200 },
  { profession: "Polizist/in (Einstieg)", median: 6800 },
  { profession: "Reinigungskraft", median: 4200 },
  { profession: "Schreiner", median: 5700 },
  { profession: "Sicherheit / Bewachung", median: 4800 },
  { profession: "Transport / Chauffeur", median: 5400 },
];

export const VBV_MEDIAN_SALARY = 7800; // Monthly median for VBV certified brokers (approx 93.6k/year)
export const VBV_TOP_SALARY = 10500; // Potential top earners

export interface BookingData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedModuleIds: string[];
}
