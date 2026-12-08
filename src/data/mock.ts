export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customer: string;
  total: number;
  items: string;
  status: OrderStatus;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  city: string;
  orders: number;
}

export interface Coupon {
  code: string;
  discount: string;
  active: boolean;
}

export const weeklySales = [320, 410, 280, 520, 610, 450, 700];

export const orders: Order[] = [
  { id: 'ORD-1042', customer: 'سارة أحمد', total: 75000, items: '3 منتجات', status: 'pending', date: '2026-12-07' },
  { id: 'ORD-1041', customer: 'مصطفى علي', total: 120000, items: '2 منتجات', status: 'confirmed', date: '2026-12-06' },
  { id: 'ORD-1040', customer: 'ريم حسن', total: 45000, items: '1 منتج', status: 'shipped', date: '2026-12-06' },
  { id: 'ORD-1039', customer: 'عمر كريم', total: 210000, items: '6 منتجات', status: 'delivered', date: '2026-12-05' },
  { id: 'ORD-1038', customer: 'ليلى فاضل', total: 98000, items: '4 منتجات', status: 'cancelled', date: '2026-12-04' },
  { id: 'ORD-1037', customer: 'حسين جواد', total: 63000, items: '2 منتجات', status: 'delivered', date: '2026-12-03' },
];

export const products: Product[] = [
  { id: 'P-01', name: 'عطر شرقي فاخر', category: 'عطور', price: 45000, stock: 24 },
  { id: 'P-02', name: 'ساعة يد جلدية', category: 'اكسسوارات', price: 120000, stock: 7 },
  { id: 'P-03', name: 'حقيبة يد نسائية', category: 'حقائب', price: 95000, stock: 0 },
  { id: 'P-04', name: 'شاشة حرير للهدايا', category: 'نسيج', price: 18000, stock: 150 },
  { id: 'P-05', name: 'مجموعة عناية بالبشرة', category: 'تجميل', price: 67000, stock: 12 },
];

export const customers: Customer[] = [
  { id: 'C-01', name: 'سارة أحمد', phone: '0770xxxxxxx', city: 'بغداد', orders: 12 },
  { id: 'C-02', name: 'مصطفى علي', phone: '0781xxxxxxx', city: 'البصرة', orders: 5 },
  { id: 'C-03', name: 'ريم حسن', phone: '0750xxxxxxx', city: 'أربيل', orders: 8 },
  { id: 'C-04', name: 'عمر كريم', phone: '0790xxxxxxx', city: 'النجف', orders: 3 },
];

export const coupons: Coupon[] = [
  { code: 'NEW10', discount: '10% لأول طلب', active: true },
  { code: 'WINTER25', discount: '25% عرض الشتاء', active: true },
  { code: 'FREESHIP', discount: 'توصيل مجاني فوق 100 ألف', active: false },
];
