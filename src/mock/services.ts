export type Service = {
  id: string;
  title: string;
  price: number;
};

export const services: Service[] = [
  { id: "baggage_10", title: "Багаж 10 кг", price: 1290 },
  { id: "baggage_20", title: "Багаж 20 кг", price: 1990 },
  { id: "baggage_32", title: "Багаж 32 кг", price: 2990 },
  { id: "seat_standard", title: "Выбор стандартного места", price: 690 },
  {
    id: "seat_extra_legroom",
    title: "Место с увеличенным пространством для ног",
    price: 1490,
  },
];
