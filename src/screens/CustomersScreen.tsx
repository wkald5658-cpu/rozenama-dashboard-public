import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { customers } from '../data/mock';

export default function CustomersScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={customers}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.city} · {item.phone}</Text>
            </View>
            <Text style={styles.orders}>{item.orders} طلب</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700' },
  name: { fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.muted },
  orders: { color: colors.primary, fontWeight: '600', fontSize: 12 },
});
