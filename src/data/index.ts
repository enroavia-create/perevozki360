// ==============================
// ПЕРЕВОЗКИ360 — Demo Data Layer
// ==============================

export type CargoType = "Тентованный" | "Рефрижератор" | "Контейнер" | "Бортовой" | "Изотерм" | "Негабарит" | "Цистерна";
export type LoadStatus = "active" | "in_progress" | "completed" | "cancelled";
export type DealStatus = "Согласование" | "Подтверждена" | "В пути" | "Завершена";
export type UserRole = "shipper" | "carrier" | "admin";

export interface Load {
  id: number;
  from: string;
  fromRegion: string;
  to: string;
  toRegion: string;
  distance: number;
  type: CargoType;
  weight: number;
  volume: number;
  rate: number;
  total: number;
  company: string;
  shipperId: number;
  match: number;
  timeAgo: number;
  isNew: boolean;
  isHot: boolean;
  isUrgent: boolean;
  isVerified: boolean;
  date: string;
  status: LoadStatus;
  description: string;
  cargoName: string;
  loadingType: string;
  paymentTerms: string;
  temperature?: string;
}

export interface Carrier {
  id: number;
  name: string;
  inn: string;
  rating: number;
  completedTrips: number;
  successRate: number;
  avgConfirmTime: number;
  cancelRate: number;
  trustIndex: number;
  city: string;
  truckTypes: CargoType[];
  reviewCount: number;
  joinedYear: number;
  verified: boolean;
  activeLoads: number;
  monthlyRevenue: number;
  avgRatePerKm: number;
}

export interface Shipper {
  id: number;
  name: string;
  inn: string;
  rating: number;
  loadsPosted: number;
  successRate: number;
  avgPaymentTime: number;
  trustIndex: number;
  city: string;
  industry: string;
  reviewCount: number;
  joinedYear: number;
  verified: boolean;
  activeLoads: number;
}

export interface Bid {
  id: number;
  loadId: number;
  carrierId: number;
  carrierName: string;
  amount: number;
  ratePerKm: number;
  createdAt: string;
  status: "pending" | "accepted" | "rejected";
  comment?: string;
}

export interface Deal {
  id: number;
  loadId: number;
  carrierId: number;
  shipperId: number;
  route: string;
  amount: number;
  status: DealStatus;
  createdAt: string;
  statusColor: string;
}

export interface DemoUser {
  email: string;
  password: string;
  role: UserRole;
  name: string;
  companyId: number;
}

// ==============================
// Cities
// ==============================
const cities = [
  { name: "Москва", region: "Московская область" },
  { name: "Санкт-Петербург", region: "Ленинградская область" },
  { name: "Казань", region: "Татарстан" },
  { name: "Екатеринбург", region: "Свердловская область" },
  { name: "Новосибирск", region: "Новосибирская область" },
  { name: "Нижний Новгород", region: "Нижегородская область" },
  { name: "Краснодар", region: "Краснодарский край" },
  { name: "Ростов-на-Дону", region: "Ростовская область" },
  { name: "Самара", region: "Самарская область" },
  { name: "Уфа", region: "Башкортостан" },
  { name: "Красноярск", region: "Красноярский край" },
  { name: "Пермь", region: "Пермский край" },
  { name: "Воронеж", region: "Воронежская область" },
  { name: "Волгоград", region: "Волгоградская область" },
  { name: "Тюмень", region: "Тюменская область" },
  { name: "Челябинск", region: "Челябинская область" },
  { name: "Иркутск", region: "Иркутская область" },
  { name: "Хабаровск", region: "Хабаровский край" },
  { name: "Владивосток", region: "Приморский край" },
  { name: "Омск", region: "Омская область" },
  { name: "Саратов", region: "Саратовская область" },
  { name: "Тула", region: "Тульская область" },
  { name: "Ярославль", region: "Ярославская область" },
  { name: "Оренбург", region: "Оренбургская область" },
  { name: "Барнаул", region: "Алтайский край" },
];

const routeDistances: Record<string, number> = {
  "Москва-Санкт-Петербург": 714,
  "Москва-Казань": 820,
  "Москва-Нижний Новгород": 424,
  "Москва-Екатеринбург": 1783,
  "Москва-Краснодар": 1360,
  "Москва-Ростов-на-Дону": 1230,
  "Москва-Самара": 1063,
  "Москва-Воронеж": 524,
  "Москва-Волгоград": 1074,
  "Москва-Тула": 193,
  "Москва-Ярославль": 282,
  "Москва-Тюмень": 2144,
  "Москва-Новосибирск": 3191,
  "Москва-Омск": 2685,
  "Москва-Красноярск": 3989,
  "Екатеринбург-Челябинск": 215,
  "Екатеринбург-Тюмень": 332,
  "Екатеринбург-Новосибирск": 1416,
  "Казань-Самара": 524,
  "Казань-Уфа": 524,
  "Казань-Екатеринбург": 964,
  "Краснодар-Ростов-на-Дону": 270,
  "Краснодар-Волгоград": 602,
  "Новосибирск-Красноярск": 769,
  "Новосибирск-Иркутск": 1875,
  "Красноярск-Иркутск": 1068,
  "Хабаровск-Владивосток": 812,
  "Самара-Уфа": 461,
  "Пермь-Екатеринбург": 368,
  "Нижний Новгород-Самара": 675,
};

function getDistance(from: string, to: string): number {
  const key = `${from}-${to}`;
  const reverseKey = `${to}-${from}`;
  return routeDistances[key] || routeDistances[reverseKey] || Math.floor(300 + Math.random() * 2000);
}

const cargoTypes: CargoType[] = ["Тентованный", "Рефрижератор", "Контейнер", "Бортовой", "Изотерм", "Негабарит", "Цистерна"];
const loadingTypes = ["Боковая", "Задняя", "Верхняя", "Боковая+задняя"];
const paymentTermsList = ["Нал при загрузке", "Безнал 3 дня", "Безнал 5 дней", "Безнал 14 дней", "Предоплата 50%"];
const cargoNames = [
  "Стройматериалы", "Продукты питания", "Электроника", "Мебель", "Текстиль",
  "Автозапчасти", "Металлопрокат", "Химическое сырьё", "Бытовая химия", "Оборудование",
  "Пластик", "Бумага", "Стекло", "Алюминий", "Керамика", "Лекарства", "Спортивный инвентарь",
  "Инструменты", "Сантехника", "Кабельная продукция",
];
const companies = [
  "ТК Меркурий", "Логистик Про", "РусТранс", "Авто-Карго", "ТрансГрупп",
  "Скорость-М", "Глобал Лог", "ДальТранс", "МегаЛог", "АлтайТранс",
  "СибТранс", "УралЛогистик", "ЮгТранс", "СеверЛог", "ВолгаТранс",
  "ОмегаКарго", "ПремиумТранс", "ТрансМастер", "СтандартЛог", "ЦентрКарго",
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length)];
}

// ==============================
// LOADS (300)
// ==============================
export const LOADS: Load[] = Array.from({ length: 300 }, (_, i) => {
  const s = i + 1;
  const fromCity = pick(cities, s * 3);
  let toCity = pick(cities, s * 7);
  if (toCity.name === fromCity.name) toCity = cities[(cities.indexOf(toCity) + 1) % cities.length];
  const dist = getDistance(fromCity.name, toCity.name);
  const rate = Math.round(45 + seededRandom(s * 11) * 55);
  const weight = [3, 5, 8, 10, 12, 15, 18, 20][Math.floor(seededRandom(s * 5) * 8)];
  const volume = [20, 30, 40, 52, 60, 68, 82][Math.floor(seededRandom(s * 13) * 7)];
  const total = Math.round(rate * dist / 1000) * 1000;
  const match = Math.round(72 + seededRandom(s * 17) * 26);
  const timeAgo = Math.floor(seededRandom(s * 23) * 120);
  const isNew = timeAgo <= 10;
  const isHot = match >= 90;
  const isUrgent = seededRandom(s * 31) > 0.75;
  const isVerified = seededRandom(s * 37) > 0.3;
  const shipperId = Math.floor(seededRandom(s * 41) * 60) + 1;
  const day = String(Math.floor(seededRandom(s * 43) * 28) + 1).padStart(2, "0");
  const month = String(Math.floor(seededRandom(s * 47) * 12) + 1).padStart(2, "0");
  const type = cargoTypes[Math.floor(seededRandom(s * 53) * cargoTypes.length)];
  const statusRoll = seededRandom(s * 59);
  const status: LoadStatus = statusRoll > 0.8 ? "completed" : statusRoll > 0.65 ? "in_progress" : "active";

  return {
    id: 1000 + i,
    from: fromCity.name,
    fromRegion: fromCity.region,
    to: toCity.name,
    toRegion: toCity.region,
    distance: dist,
    type,
    weight,
    volume,
    rate,
    total,
    company: pick(companies, s * 61),
    shipperId,
    match,
    timeAgo,
    isNew,
    isHot,
    isUrgent,
    isVerified,
    date: `${day}.${month}.25`,
    status,
    description: `Груз ${pick(cargoNames, s * 67)}, требует аккуратной погрузки. ${isUrgent ? "СРОЧНО. " : ""}Перезвонить по прибытии.`,
    cargoName: pick(cargoNames, s * 67),
    loadingType: pick(loadingTypes, s * 71),
    paymentTerms: pick(paymentTermsList, s * 73),
    temperature: type === "Рефрижератор" ? `${-Math.floor(seededRandom(s * 79) * 20 + 2)}°C` : undefined,
  };
});

// ==============================
// CARRIERS (80)
// ==============================
const carrierNames = [
  "ООО ТК Меркурий", "ИП Иванов А.С.", "ООО Логистик Про", "ИП Петров В.Н.", "ООО РусТранс",
  "ИП Сидоров К.И.", "ООО Авто-Карго", "ИП Козлов Д.А.", "ООО ТрансГрупп", "ИП Новиков М.Е.",
  "ООО Скорость-М", "ИП Морозов П.В.", "ООО Глобал Лог", "ИП Волков Г.А.", "ООО ДальТранс",
  "ИП Соколов Н.С.", "ООО МегаЛог", "ИП Лебедев О.Р.", "ООО АлтайТранс", "ИП Козловский И.И.",
  "ООО СибТранс", "ИП Федоров Т.В.", "ООО УралЛогистик", "ИП Захаров Б.А.", "ООО ЮгТранс",
  "ИП Кузнецов С.П.", "ООО СеверЛог", "ИП Попов Р.Г.", "ООО ВолгаТранс", "ИП Белов А.Н.",
  "ООО ОмегаКарго", "ИП Миронов П.Д.", "ООО ПремиумТранс", "ИП Гусев В.К.", "ООО ТрансМастер",
  "ИП Орлов Д.С.", "ООО СтандартЛог", "ИП Фролов А.М.", "ООО ЦентрКарго", "ИП Тихонов Н.В.",
  "ООО АгроТранс", "ИП Медведев Г.И.", "ООО ТехЛог", "ИП Громов А.В.", "ООО СпецТранс",
  "ИП Абрамов И.Н.", "ООО ВостокТранс", "ИП Назаров К.А.", "ООО ПолюсТранс", "ИП Андреев Д.В.",
  "ООО КоммерцТранс", "ИП Борисов С.Е.", "ООО ПартнерЛог", "ИП Сорокин Р.А.", "ООО АвтоМастер",
  "ИП Ковалев В.П.", "ООО ДорогаЛог", "ИП Степанов А.Ю.", "ООО РегионТранс", "ИП Романов Г.В.",
  "ООО ТрансАльянс", "ИП Яковлев С.И.", "ООО КаргоПро", "ИП Смирнов Д.Н.", "ООО ТрансСервис",
  "ИП Никитин О.А.", "ООО ГлавТранс", "ИП Савельев В.В.", "ООО АвангардТранс", "ИП Рябов П.М.",
  "ООО МирТранс", "ИП Куликов А.Б.", "ООО ОптиЛог", "ИП Виноградов Д.С.", "ООО БыстроТранс",
  "ИП Зайцев К.П.", "ООО ФортТранс", "ИП Макаров С.А.", "ООО ТракТранс", "ИП Блинов А.И.",
];

export const CARRIERS: Carrier[] = Array.from({ length: 80 }, (_, i) => {
  const s = i + 1;
  return {
    id: s,
    name: carrierNames[i] || `ИП Перевозчик ${s}`,
    inn: `${7700000000 + s * 137}`,
    rating: Math.round((3.5 + seededRandom(s * 83) * 1.5) * 10) / 10,
    completedTrips: Math.floor(50 + seededRandom(s * 89) * 2000),
    successRate: Math.round(85 + seededRandom(s * 97) * 14),
    avgConfirmTime: Math.round(15 + seededRandom(s * 101) * 120),
    cancelRate: Math.round(seededRandom(s * 103) * 8 * 10) / 10,
    trustIndex: Math.round(70 + seededRandom(s * 107) * 29),
    city: pick(cities, s * 109).name,
    truckTypes: cargoTypes.filter((_, ti) => seededRandom(s * 113 + ti) > 0.6) as CargoType[],
    reviewCount: Math.floor(10 + seededRandom(s * 127) * 200),
    joinedYear: Math.floor(2018 + seededRandom(s * 131) * 6),
    verified: seededRandom(s * 137) > 0.3,
    activeLoads: Math.floor(seededRandom(s * 139) * 8),
    monthlyRevenue: Math.round((200 + seededRandom(s * 141) * 1800) * 1000),
    avgRatePerKm: Math.round(45 + seededRandom(s * 143) * 55),
  };
});

// ==============================
// SHIPPERS (60)
// ==============================
const shipperNames = [
  "ООО Стройтехника", "АО ПродТорг", "ООО ЭлектроМаркет", "ИП Фурнитура Мебель",
  "ООО ТекстильГрупп", "АО АвтоДеталь", "ООО МеталлТрейд", "ООО ХимСырьё",
  "АО БытХим", "ООО ОборудТрейд", "ООО ПластПром", "АО БумагаОпт",
  "ООО СтеклоТорг", "АО АлюминийПром", "ООО КерамикаОпт", "АО ФармаЛог",
  "ООО СпортТовары", "ИП ИнструментОпт", "ООО СантехТорг", "АО КабельПром",
  "ООО АгроМаркет", "АО ГорнодобТрейд", "ООО ТехСнаб", "АО МашиноСтрой",
  "ООО ДревТорг", "АО ТранснефтьПрод", "ООО ПищеОпт", "АО ЭнергоСнаб",
  "ООО МедТехника", "АО СтройОпт", "ООО УпаковкаМаркет", "АО ПолимерТрейд",
  "ООО ЛогистикМаркет", "АО ФинансТрейд", "ООО ТороМаркет", "АО БиоТрейд",
  "ООО ЦифраМаркет", "АО ГрузТрейд", "ООО НовоТрейд", "АО ПартнёрСнаб",
  "ООО ВостокТрейд", "АО ЗападТрейд", "ООО СеверТрейд", "АО ЮгТрейд",
  "ООО ЦентрТрейд", "АО МегаТрейд", "ООО ПромТрейд", "АО ЭкспортТрейд",
  "ООО АгроТрейд", "АО МедиаТрейд", "ООО МоторТрейд", "АО ТехноТрейд",
  "ООО БизнесТрейд", "АО ОфисТрейд", "ООО ДомТрейд", "АО ТектоТрейд",
  "ООО ГринТрейд", "АО НордТрейд", "ООО ЮниТрейд", "АО АльфаТрейд",
];
const industries = ["Строительство", "Продукты питания", "Электроника", "Мебель", "Текстиль", "Автозапчасти", "Металлургия", "Химия", "Фармацевтика", "Сельское хозяйство"];

export const SHIPPERS: Shipper[] = Array.from({ length: 60 }, (_, i) => {
  const s = i + 1;
  return {
    id: s,
    name: shipperNames[i] || `ООО Заказчик ${s}`,
    inn: `${5000000000 + s * 193}`,
    rating: Math.round((3.8 + seededRandom(s * 151) * 1.2) * 10) / 10,
    loadsPosted: Math.floor(20 + seededRandom(s * 157) * 500),
    successRate: Math.round(88 + seededRandom(s * 163) * 11),
    avgPaymentTime: Math.round(1 + seededRandom(s * 167) * 14),
    trustIndex: Math.round(72 + seededRandom(s * 173) * 27),
    city: pick(cities, s * 179).name,
    industry: pick(industries, s * 181),
    reviewCount: Math.floor(5 + seededRandom(s * 183) * 150),
    joinedYear: Math.floor(2017 + seededRandom(s * 187) * 7),
    verified: seededRandom(s * 191) > 0.25,
    activeLoads: Math.floor(seededRandom(s * 193) * 12),
  };
});

// ==============================
// BIDS (500)
// ==============================
export const BIDS: Bid[] = Array.from({ length: 500 }, (_, i) => {
  const s = i + 1;
  const load = LOADS[Math.floor(seededRandom(s * 197) * LOADS.length)];
  const carrier = CARRIERS[Math.floor(seededRandom(s * 199) * CARRIERS.length)];
  const bidRate = Math.round(load.rate * (0.85 + seededRandom(s * 211) * 0.3));
  const statusRoll = seededRandom(s * 223);
  const hours = Math.floor(seededRandom(s * 227) * 48);
  const minutes = Math.floor(seededRandom(s * 229) * 60);
  return {
    id: 9000 + i,
    loadId: load.id,
    carrierId: carrier.id,
    carrierName: carrier.name,
    amount: Math.round(bidRate * load.distance / 1000) * 1000,
    ratePerKm: bidRate,
    createdAt: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,
    status: statusRoll > 0.7 ? "accepted" : statusRoll > 0.4 ? "rejected" : "pending",
    comment: seededRandom(s * 233) > 0.6 ? "Готов выехать в удобное время. Опыт 5+ лет." : undefined,
  };
});

// ==============================
// DEALS (120)
// ==============================
const dealRoutes = [
  "Москва → Казань", "Москва → Санкт-Петербург", "Нижний Новгород → Екатеринбург",
  "Краснодар → Москва", "Самара → Уфа", "Екатеринбург → Тюмень",
  "Москва → Ростов-на-Дону", "Новосибирск → Красноярск", "Казань → Самара",
  "Пермь → Екатеринбург",
];
const dealStatuses: DealStatus[] = ["Согласование", "Подтверждена", "В пути", "Завершена"];
const dealStatusColors: Record<DealStatus, string> = {
  "Согласование": "text-warning bg-warning/10 border-warning/20",
  "Подтверждена": "text-info bg-info/10 border-info/20",
  "В пути": "text-primary bg-primary/10 border-primary/20",
  "Завершена": "text-success bg-success/10 border-success/20",
};

export const DEALS: Deal[] = Array.from({ length: 120 }, (_, i) => {
  const s = i + 1;
  const status = dealStatuses[Math.floor(seededRandom(s * 239) * dealStatuses.length)];
  const timeAgo = Math.floor(seededRandom(s * 241) * 72);
  const amounts = [34000, 48000, 51000, 62000, 72000, 87000, 93000, 115000, 142000, 67000, 88000, 103000];
  return {
    id: 5000 + i,
    loadId: LOADS[Math.floor(seededRandom(s * 243) * LOADS.length)].id,
    carrierId: Math.floor(seededRandom(s * 247) * 80) + 1,
    shipperId: Math.floor(seededRandom(s * 251) * 60) + 1,
    route: pick(dealRoutes, s * 253),
    amount: pick(amounts, s * 257),
    status,
    createdAt: `${timeAgo} ч. назад`,
    statusColor: dealStatusColors[status],
  };
});

// ==============================
// DEMO USERS
// ==============================
export const DEMO_USERS: DemoUser[] = [
  { email: "carrier@demo.ru", password: "demo123", role: "carrier", name: "ИП Иванов А.С.", companyId: 1 },
  { email: "shipper@demo.ru", password: "demo123", role: "shipper", name: "ООО Стройтехника", companyId: 1 },
  { email: "admin@demo.ru", password: "demo123", role: "admin", name: "Администратор", companyId: 0 },
];

// ==============================
// HELPERS
// ==============================
export function getBidsForLoad(loadId: number): Bid[] {
  return BIDS.filter(b => b.loadId === loadId).slice(0, 8);
}

export function getLoadsForShipper(shipperId: number): Load[] {
  return LOADS.filter(l => l.shipperId === shipperId);
}

export function getCarrierById(id: number): Carrier | undefined {
  return CARRIERS.find(c => c.id === id);
}

export function getShipperById(id: number): Shipper | undefined {
  return SHIPPERS.find(s => s.id === id);
}

export function getLoadById(id: number): Load | undefined {
  return LOADS.find(l => l.id === id);
}
