import React, { useState } from 'react';
import { FlatList, View, Text, StyleSheet, Pressable, Modal, Button } from 'react-native';
import { colors, statusColors, statusLabels } from '../theme';
import { orders as initialOrders, Order, OrderStatus } from '../data/mock';

export default function OrdersScreen() {
  const [orders, setOrders] = useState(initialOrders);
  const [selected, setSelected] = useState<Order | null>(null);

  const nextStatus: Record<OrderStatus, OrderStatus> = {
    pending: 'confirmed', confirmed: 'shipped', shipped: 'delivered',
    delivered: 'delivered', cancelled: 'cancelled',
  };

  const advance = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: nextStatus[o.status] } : o))
    );
    setSelected((s) => (s ? { ...s, status: nextStatus[s.status] } : s));
  };

  return (
    <View style={styles.screen}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => setSelected(item)}>
            <View>
              <Text style={styles.id}>{item.id}</Text>
              <Text style={styles.sub}>{item.customer} · {item.items}</Text>
              <Text style={styles.sub}>{item.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              <Text style={styles.total}>{item.total.toLocaleString('en-US')} د.ع</Text>
              <View style={[styles.badge, { backgroundColor: statusColors[item.status] }]}>
                <Text style={styles.badgeText}>{statusLabels[item.status]}</Text>
              </View>
            </View>
          </Pressable>
        )}
      />

      <Modal visible={selected !== null} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            {selected && (
              <>
                <Text style={styles.modalTitle}>{selected.id}</Text>
                <Text>العميل: {selected.customer}</Text>
                <Text>المجموع: {selected.total.toLocaleString('en-US')} د.ع</Text>
                <Text>المنتجات: {selected.items}</Text>
                <Text>الحالة: {statusLabels[selected.status]}</Text>
                {selected.status !== 'delivered' && selected.status !== 'cancelled' && (
                  <Button title="تحديث الحالة للتالي" onPress={() => advance(selected.id)} />
                )}
                <Button title="إغلاق" color={colors.muted} onPress={() => setSelected(null)} />
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14, flexDirection: 'row', justifyContent: 'space-between' },
  id: { fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.muted },
  total: { fontWeight: '700', color: colors.text },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modal: { backgroundColor: colors.card, padding: 20, gap: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
});
