/**
 * عنوان الـ API يُقرأ من متغير البيئة (انظر .env.example).
 * إن لم يوجد، تعمل الشاشات على البيانات التجريبية داخل src/data/mock.ts.
 */
export const API_BASE_URL: string | undefined =
  (process.env.EXPO_PUBLIC_API_URL as string | undefined) || undefined;

export const isDemoMode = !API_BASE_URL;
