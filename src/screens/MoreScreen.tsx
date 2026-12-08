import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { coupons } from '../data/mock';

export default function MoreScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>الإعدادات والإدارة</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الشحن</Text>
        <Text style={styles.line}>• شركات التوصيل السريع والمحلي</Text>
        <Text style={styles.line}>• مناطق التوصيل ومسافاتها</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الدفع</Text>
        <Text style={styles.line}>• الدفع عند الاستلام</Text>
        <Text style={styles.line}>• محافظ إلكترونية وبطاقات</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الكوبونات</Text>
        {coupons.map((c) => (
          <View key={c.code} style={styles.couponRow}>
            <Text style={styles.code}>{c.code}</Text>
            <Text style={styles.line}>{c.discount}</Text>
            <Text style={[styles.state, { color: c.active ? colors.ok : colors.danger }]}>
              {c.active ? 'مفعّل' : 'موقوف'}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الفريق والصلاحيات</Text>
        <Text style={styles.line}>• إدارة الموظفين وأدوارهم</Text>
        <Text style={styles.line}>• المتاجر المرتبطة بالحساب</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 8 },
  line: { fontSize: 13, color: colors.text, paddingVertical: 2 },
  couponRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  code: { fontWeight: '700', color: colors.primary },
  state: { fontWeight: '700', fontSize: 12 },
});
