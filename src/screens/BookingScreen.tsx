import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Header from '../components/Header'
import UIButton from '../components/UIButton'
import { useSupabase } from '../context/SupabaseContext'

const BookingScreen: React.FC = () => {
  const params = useLocalSearchParams() as any
  const { serviceId } = params
  const { fetchServices, createBooking, fetchBookings } = useSupabase()
  const [service, setService] = useState<any | null>(null)
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    const load = async () => {
      // If a full service object was passed in params, use it
      if (params?.service) {
        try {
            const parsed = JSON.parse(params.service)
            setService(parsed)
            return
          } catch {
            // fallthrough to fetching by id
          }
      }

      if (serviceId) {
        const { data } = await fetchServices()
        const s = (data || []).find((x: any) => x.id === serviceId)
        setService(s)
      }
    }
    load()
  }, [serviceId, fetchServices, params])

  useEffect(() => {
    // simple fixed slots for demo
    setAvailableSlots(['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'])
  }, [])

  const submit = async () => {
    if (!service || !date || !timeSlot) return Alert.alert('Please pick a date and time')

    // check if slot is already booked (basic check)
  const { data: bookings } = await fetchBookings()
    const clash = (bookings || []).find((b: any) => b.date === date && b.time_slot === timeSlot)
    if (clash) return Alert.alert('Slot taken', 'Please choose another slot')

  const { error } = await createBooking({ service_id: service.id, date, time_slot: timeSlot })
    if (error) return Alert.alert('Error', error.message || 'Could not create booking')

    router.replace('/my-appointments')
  }

  return (
    <View style={styles.container}>
      <Header title={`Booking — ${service ? service.name : ''}`} />
      {service ? (
        <>
          <Text style={styles.title}>{service.description}</Text>

          <Text style={{ marginTop: 12, color: '#ddd' }}>Date (YYYY-MM-DD)</Text>
          <TextInput value={date} onChangeText={setDate} placeholder="2025-11-06" placeholderTextColor="#666" style={styles.input} />

          <Text style={{ marginTop: 12, color: '#ddd' }}>Available Time Slots</Text>
          <FlatList
            data={availableSlots}
            keyExtractor={(s) => s}
            horizontal
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.slot, item === timeSlot ? { backgroundColor: '#222', borderColor: '#333' } : {}]}
                onPress={() => setTimeSlot(item)}
              >
                <Text style={{ color: item === timeSlot ? '#fff' : '#ddd' }}>{item}</Text>
              </TouchableOpacity>
            )}
          />
          
          <View style={{ marginTop: 18 }}>
            <UIButton title="Confirm Booking" onPress={submit} />
          </View>
        </>
      ) : (
        <Text style={{ color: '#ddd' }}>Loading service...</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6, marginTop: 8 },
  slot: { padding: 10, margin: 6, borderRadius: 6, borderWidth: 1, borderColor: '#ddd' },
  confirm: { backgroundColor: '#f5c84a', padding: 12, borderRadius: 8, alignItems: 'center' },
  confirmText: { color: '#000', fontWeight: '700' },
})

export default BookingScreen
