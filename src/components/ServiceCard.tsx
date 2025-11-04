import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = {
  service: any
  onPress?: () => void
}

const ServiceCard: React.FC<Props> = ({ service, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View>
        <Text style={styles.title}>{service.name}</Text>
        {service.description ? <Text style={styles.desc}>{service.description}</Text> : null}
        <Text style={styles.meta}>${service.price} • {service.duration} min</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#000',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#f5c84a' },
  desc: { color: '#ddd', marginTop: 6 },
  meta: { marginTop: 10, color: '#ff5a5f', fontWeight: '600' },
})

export default ServiceCard
