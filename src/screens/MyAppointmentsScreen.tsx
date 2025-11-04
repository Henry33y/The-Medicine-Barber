import React, { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import Header from '../components/Header'
import UIButton from '../components/UIButton'
import { useSupabase } from '../context/SupabaseContext'

const MyAppointmentsScreen: React.FC = () => {
  const { fetchBookings, cancelBooking } = useSupabase()
  const [bookings, setBookings] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      const { data } = await fetchBookings()
      setBookings(data || [])
    }
    load()
  }, [cancelBooking, fetchBookings])

  const onCancel = async (id: string) => {
    const { error } = await cancelBooking(id)
    if (error) return Alert.alert('Error', error.message || 'Could not cancel')
  const { data } = await fetchBookings()
  setBookings(data || [])
  }

  const upcoming = bookings.filter((b) => new Date(b.date) >= new Date())
  const past = bookings.filter((b) => new Date(b.date) < new Date())

  return (
    <View style={styles.container}>
      <Header title="My Appointments" />
      <Text style={styles.h}>Upcoming</Text>
      <FlatList data={upcoming} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={{ fontWeight: '700', color: '#fff' }}>{item.services?.name}</Text>
          <Text style={{ color: '#ddd' }}>{item.date} • {item.time_slot}</Text>
          <View style={{ marginTop: 8 }}>
            <UIButton variant="danger" title="Cancel" onPress={() => onCancel(item.id)} />
          </View>
        </View>
      )} />

      <Text style={[styles.h, { marginTop: 12 }]}>Past</Text>
      <FlatList data={past} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={{ fontWeight: '700', color: '#fff' }}>{item.services?.name}</Text>
          <Text style={{ color: '#ddd' }}>{item.date} • {item.time_slot}</Text>
        </View>
      )} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  h: { fontWeight: '700', fontSize: 16 },
  item: { padding: 10, borderRadius: 6, backgroundColor: '#111', marginBottom: 8 },
  cancel: { marginTop: 8, backgroundColor: '#ff5a5f', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, alignSelf: 'flex-start' },
  cancelText: { color: '#fff', fontWeight: '700' },
})

export default MyAppointmentsScreen
