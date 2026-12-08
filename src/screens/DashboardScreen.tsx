import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { weeklySales, orders } from '../data/mock';

function StatCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <View style={[styles.stat, { borderLeftColor: accent }]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const pending = orders.filter((o) => o.status === 'pending').length;
  const revenue = orders
    .filter((o) => o.status === 'delivered')
    .reduce((s, o) => s + o.total, 0);
  const max = Math.max(...weeklySales);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>لوحة الإحصائيات</Text>
      <View style={styles.grid}>
        <StatCard label="إيرادات المسلّم" value={revenue.toLocaleString('en-US') + ' د.ع'} accent={colors.ok} />
        <StatCard label="طلبات قيد الانتظار" value={String(pending)} accent={colors.warn} />
        <StatCard label="طلبات اليوم" value="6" accent={colors.primary} />
        <StatCard label="منتجات نفذت" value="1" accent={colors.danger} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>مبيعات الأسبوع (ألف د.ع)</Text>
        <View style={styles.chart}>
          {weeklySales.map((v, i) => (
            <View key={i} style={styles.barWrap}>
              <View style={[styles.bar, { height: (v / max) * 100 }]} />
              <Text style={styles.barLabel}>{v}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>أحدث الطلبات</Text>
        {orders.slice(0, 3).map((o) => (
          <View key={o.id} style={styles.row}>
            <Text>{o.customer}</Text>
            <Text style={styles.muted}>{o.total.toLocaleString('en-US')} د.ع</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: { width: '47%', backgroundColor: colors.card, borderRadius: 12, padding: 14, borderLeftWidth: 4 },
  statValue: { fontSize: 16, fontWeight: '700', color: colors.text },
  statLabel: { fontSize: 12, color: colors.muted, marginTop: 4 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 10 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 130 },
  barWrap: { alignItems: 'center', flex: 1 },
  bar: { width: 18, backgroundColor: colors.primary, borderRadius: 6 },
  barLabel: { fontSize: 10, color: colors.muted, marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  muted: { color: colors.muted },
});
