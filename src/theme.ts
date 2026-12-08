export const colors = {
  primary: '#1e6f5c',
  primaryDark: '#155243',
  bg: '#f5f6fa',
  card: '#ffffff',
  text: '#1c1c1e',
  muted: '#8e8e93',
  danger: '#d9455f',
  warn: '#e8a33d',
  ok: '#3aa76d',
  border: '#e5e5ea',
};

export const statusColors: Record<string, string> = {
  pending: colors.warn,
  confirmed: '#2f7bd9',
  shipped: '#7b5cd6',
  delivered: colors.ok,
  cancelled: colors.danger,
};

export const statusLabels: Record<string, string> = {
  pending: 'قيد الانتظار',
  confirmed: 'مؤكد',
  shipped: 'قيد التوصيل',
  delivered: 'تم التسليم',
  cancelled: 'ملغي',
};
