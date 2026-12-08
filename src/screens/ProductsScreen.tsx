import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { products } from '../data/mock';

export default function ProductsScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={products}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.category} · {item.price.toLocaleString('en-US')} د.ع</Text>
            </View>
            <Text style={[styles.stock, item.stock === 0 && styles.out]}>
              {item.stock === 0 ? 'نفذ' : 'مخزون: ' + item.stock}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  stock: { fontSize: 12, color: colors.ok, fontWeight: '600' },
  out: { color: colors.danger },
});
