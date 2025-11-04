import React, { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import Header from '../components/Header'
import UIButton from '../components/UIButton'
import { useSupabase } from '../context/SupabaseContext'

const AdminScreen: React.FC = () => {
  const { fetchServices, addService, deleteService } = useSupabase()
  const [services, setServices] = useState<any[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [duration, setDuration] = useState('')

  useEffect(() => {
    const load = async () => {
      const { data } = await fetchServices()
      setServices(data || [])
    }
    load()
  }, [fetchServices])

  const create = async () => {
    const { error } = await addService({ name, price: Number(price), duration: Number(duration) })
    if (error) return Alert.alert('Error', error.message || 'Could not add')
    setName(''); setPrice(''); setDuration('')
    const { data } = await fetchServices()
    setServices(data || [])
  }

  return (
    <View style={styles.container}>
      <Header title="Admin" subtitle="Manage services" />
      <Text style={styles.h}>Add Service</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} placeholderTextColor="#999" />
      <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} placeholderTextColor="#999" />
      <TextInput placeholder="Duration (min)" value={duration} onChangeText={setDuration} keyboardType="numeric" style={styles.input} placeholderTextColor="#999" />
      <View style={{ marginBottom: 12 }}>
        <UIButton title="Add" onPress={create} />
      </View>

      <Text style={[styles.h, { marginTop: 12 }]}>Services</Text>
      <FlatList data={services} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={{ fontWeight: '700', color: '#fff' }}>{item.name}</Text>
          <Text style={{ color: '#ddd' }}>${item.price} • {item.duration} min</Text>
          <View style={{ marginTop: 8 }}>
            <UIButton variant="danger" title="Delete" onPress={async () => { await deleteService(item.id); const { data } = await fetchServices(); setServices(data || []) }} />
          </View>
        </View>
      )} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  h: { fontWeight: '700', fontSize: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#222', padding: 8, borderRadius: 6, marginBottom: 8, backgroundColor: '#0f0f0f', color: '#fff' },
  item: { padding: 10, borderRadius: 6, backgroundColor: '#111', marginBottom: 8 },
  addBtn: { backgroundColor: '#f5c84a', padding: 10, borderRadius: 6, alignItems: 'center', marginBottom: 12 },
  addText: { color: '#000', fontWeight: '700' },
  deleteBtn: { backgroundColor: '#ff5a5f', padding: 8, borderRadius: 6, alignSelf: 'flex-start', marginTop: 8 },
  deleteText: { color: '#fff', fontWeight: '700' },
})

export default AdminScreen
