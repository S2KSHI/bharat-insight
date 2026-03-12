export interface DataRow {
  id: number;
  state: string;
  year: string;
  crop?: string;
  production?: number;
  area?: number;
  disease?: string;
  cases?: number;
  mortality?: number;
  school?: string;
  students?: number;
  literacy?: number;
  district: string;
  value: number;
  category: string;
}

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Puducherry"
];

const districts = [
  "Ahmedabad","Pune","Nagpur","Surat","Jaipur","Lucknow",
  "Kanpur","Patna","Bhopal","Indore","Vadodara","Coimbatore",
  "Kochi","Vizag","Bhubaneswar","Ranchi","Raipur","Dehradun",
  "Shimla","Gangtok","Aizawl","Imphal","Shillong","Kohima"
];

const crops = [
  "Rice","Wheat","Maize","Sugarcane","Cotton",
  "Soybean","Groundnut","Mustard","Sunflower","Jowar",
  "Bajra","Ragi","Barley","Lentils","Chickpea",
  "Mung Bean","Pigeon Pea","Jute","Tea","Coffee"
];

const diseases = [
  "Malaria","Dengue","Typhoid","TB","Cholera",
  "COVID-19","Hepatitis B","Chikungunya","Pneumonia","Diarrhea"
];

// Fast LCG random number generator - much faster than Math.sin
class FastRandom {
  private seed: number;
  constructor(seed: number) { this.seed = seed >>> 0; }
  next(): number {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
}

// Cache so data is generated ONCE only - no lag on tab switching
const cache = new Map<string, DataRow[]>();

export function generateAgricultureData(count = 5000): DataRow[] {
  const key = `agri_${count}`;
  if (cache.has(key)) return cache.get(key)!;
  const rng = new FastRandom(42);
  const sl = indianStates.length, dl = districts.length, cl = crops.length;
  const data: DataRow[] = Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    state: indianStates[Math.floor(rng.next() * sl)],
    district: districts[Math.floor(rng.next() * dl)],
    year: String(2010 + Math.floor(rng.next() * 14)),
    crop: crops[Math.floor(rng.next() * cl)],
    production: Math.floor(rng.next() * 50000) + 500,
    area: Math.floor(rng.next() * 10000) + 100,
    value: Math.floor(rng.next() * 100000),
    category: crops[Math.floor(rng.next() * cl)],
  }));
  cache.set(key, data);
  return data;
}

export function generateHealthData(count = 5000): DataRow[] {
  const key = `health_${count}`;
  if (cache.has(key)) return cache.get(key)!;
  const rng = new FastRandom(99);
  const sl = indianStates.length, dl = districts.length, disL = diseases.length;
  const data: DataRow[] = Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    state: indianStates[Math.floor(rng.next() * sl)],
    district: districts[Math.floor(rng.next() * dl)],
    year: String(2010 + Math.floor(rng.next() * 14)),
    disease: diseases[Math.floor(rng.next() * disL)],
    cases: Math.floor(rng.next() * 10000) + 10,
    mortality: Math.floor(rng.next() * 500),
    value: Math.floor(rng.next() * 10000),
    category: diseases[Math.floor(rng.next() * disL)],
  }));
  cache.set(key, data);
  return data;
}

export function generateEducationData(count = 5000): DataRow[] {
  const key = `edu_${count}`;
  if (cache.has(key)) return cache.get(key)!;
  const rng = new FastRandom(77);
  const sl = indianStates.length, dl = districts.length;
  const data: DataRow[] = Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    state: indianStates[Math.floor(rng.next() * sl)],
    district: districts[Math.floor(rng.next() * dl)],
    year: String(2010 + Math.floor(rng.next() * 14)),
    school: `School ${Math.floor(rng.next() * 9000) + 1000}`,
    students: Math.floor(rng.next() * 5000) + 100,
    literacy: Math.floor(rng.next() * 40) + 55,
    value: Math.floor(rng.next() * 5000),
    category: "Education",
  }));
  cache.set(key, data);
  return data;
}

export const indianStatesArr = indianStates;

export function getDataByDept(dept: string): DataRow[] {
  if (dept === "health") return generateHealthData(5000);
  if (dept === "education") return generateEducationData(5000);
  return generateAgricultureData(5000);
}
