import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Header from '../components/Header'
import { supabase } from '../lib/supabaseClient'

const ServicesScreen: React.FC = () => {
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const router = useRouter()

  const fetchServices = useCallback(async () => {
    setError(null)
    try {
      const { data, error } = await supabase.from('services').select('*')
      if (error) throw error
      setServices(data || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load services')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    setLoading(true)
    fetchServices()
  }, [fetchServices])

  const onRefresh = () => {
    setRefreshing(true)
    fetchServices()
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.serviceTitle}>{item.name}</Text>
        </View>

        <TouchableOpacity style={styles.bookPill} onPress={() => router.push({ pathname: '/booking', params: { service: JSON.stringify(item) } })}>
          <Feather name="calendar" size={16} color="#000" />
          <Text style={styles.bookPillText}>Book Now</Text>
        </TouchableOpacity>
      </View>

      {item.description ? <Text style={styles.description}>{item.description}</Text> : null}

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Feather name="dollar-sign" size={14} color="#aaa" />
          <Text style={styles.meta}>{`GHS ${item.price}`}</Text>
        </View>
        <View style={styles.metaItem}>
          <Feather name="clock" size={14} color="#aaa" />
          <Text style={styles.meta}>{`${item.duration} mins`}</Text>
        </View>
      </View>
    </View>
  )

  if (loading) return <View style={styles.loadingWrap}><ActivityIndicator size="large" color="#f5c84a" /></View>

  return (
    <View style={styles.container}>
      <Header title="Our Services" />

      {error ? (
        <View style={styles.centerWrap}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retry} onPress={() => { setLoading(true); fetchServices() }}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={services}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ padding: 12, paddingBottom: 24 }}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#f5c84a" />}
          ListEmptyComponent={<View style={styles.centerWrap}><Text style={styles.empty}>No services found.</Text></View>}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#000' },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  centerWrap: { padding: 20, alignItems: 'center' },
  card: { backgroundColor: '#0b0b0b', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#161616' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  serviceTitle: { color: '#fff', fontWeight: '800', fontSize: 16 },
  bookBtn: { backgroundColor: '#f5c84a', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 },
  bookBtnText: { color: '#000', fontWeight: '800' },
  bookPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5c84a', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12 },
  bookPillText: { color: '#000', fontWeight: '800', marginLeft: 8 },
  description: { color: '#ddd', marginTop: 8 },
  metaRow: { flexDirection: 'row', marginTop: 10, alignItems: 'center' },
  meta: { color: '#aaa', marginRight: 8 },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
  retry: { marginTop: 12, backgroundColor: '#111', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: '#222' },
  retryText: { color: '#f5c84a', fontWeight: '700' },
  errorText: { color: '#ff5a5f' },
  empty: { color: '#888' }
})

export default ServicesScreen
