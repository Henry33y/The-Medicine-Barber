import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Header from '../components/Header'
import ServiceCard from '../components/ServiceCard'
import { useSupabase } from '../context/SupabaseContext'

const HomeScreen: React.FC = () => {
  const router = useRouter()

  const { fetchServices } = useSupabase()
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      const { data } = await fetchServices()
      setServices(data || [])
    }
    load()
  }, [fetchServices])

  const featured = services.slice(0, 3)

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 18 }}>
      <Header title="Medicine Barber" subtitle="Look Sharp. Feel Sharp." />

      {/* Greeting card */}
      <View style={styles.card}>
        <View style={styles.rowSpace}>
          <View>
            <Text style={styles.greet}>Good afternoon, Alex</Text>
            <Text style={styles.subText}>Next available today • 10:30 — 18:00</Text>
          </View>

          <View style={styles.badgesRight}>
            <View style={styles.pill}><Text style={styles.pillText}>Premium Care</Text></View>
            <View style={[styles.pill, { marginTop: 8, backgroundColor: '#111' }]}><Text style={[styles.pillText, { color: '#ddd' }]}>Walk‑ins welcome</Text></View>
          </View>
        </View>

        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.action} onPress={() => router.push('/booking')}>
            <Feather name="calendar" size={20} color="#f5c84a" />
            <Text style={styles.actionText}>Book appointment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.action} onPress={() => router.push('/services')}>
            <Feather name="grid" size={20} color="#f5c84a" />
            <Text style={styles.actionText}>Browse services</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.action} onPress={() => router.push('/my-appointments')}>
            <Feather name="clock" size={20} color="#f5c84a" />
            <Text style={styles.actionText}>My appointments</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.action} onPress={() => router.push('/admin')}>
            <Feather name="star" size={20} color="#f5c84a" />
            <Text style={styles.actionText}>Membership</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured services */}
      <View style={[styles.card, { marginTop: 14 }]}>
        <View style={styles.rowSpace}>
          <Text style={styles.sectionTitle}>Featured services</Text>
          <TouchableOpacity style={styles.seeAll}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>

        {featured.map((s) => (
          <View key={s.id} style={styles.featureRow}>
            <ServiceCard service={s} onPress={() => router.push({ pathname: '/booking', params: { serviceId: s.id } })} />
          </View>
        ))}
      </View>

      {/* Barber carousel removed — out of scope */}

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  card: { backgroundColor: '#0b0b0b', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#161616', marginBottom: 8 },
  rowSpace: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greet: { color: '#fff', fontSize: 16, fontWeight: '800' },
  subText: { color: '#888', marginTop: 4, fontSize: 12 },
  badgesRight: { alignItems: 'flex-end' },
  pill: { backgroundColor: '#111', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16 },
  pillText: { color: '#f5c84a', fontWeight: '700', fontSize: 12 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, justifyContent: 'space-between' },
  action: { width: '48%', backgroundColor: '#080808', paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10, alignItems: 'flex-start', marginBottom: 10, borderWidth: 1, borderColor: '#222' },
  actionText: { color: '#ddd', marginTop: 8, fontWeight: '700' },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  seeAll: { paddingHorizontal: 8, paddingVertical: 6, backgroundColor: '#080808', borderRadius: 12 },
  seeAllText: { color: '#f5c84a', fontWeight: '700' },
  featureRow: { marginTop: 10 },
  manage: { color: '#f5c84a', fontWeight: '700' },
  avatarWrap: { alignItems: 'center', marginRight: 12 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '800' },
  avatarLabel: { color: '#ddd', marginTop: 6, fontSize: 12 }
})

export default HomeScreen
