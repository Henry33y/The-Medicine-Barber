import { Feather, MaterialIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, View, ViewStyle } from 'react-native'

type Props = {
  title?: string
  subtitle?: string
  right?: React.ReactNode
  style?: ViewStyle
}

const Header: React.FC<Props> = ({ title, subtitle, right, style }) => {
  return (
    <View style={[styles.container, style]}>
      <View>
        <Text style={styles.title}>{title || 'Medicine Barber'}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.right}>{right ? right : (
        <View style={styles.iconsRow}>
          <Feather name="user" size={18} color="#fff" style={{ marginRight: 12 }} />
          <MaterialIcons name="settings" size={18} color="#fff" />
        </View>
      )}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingTop: 14, paddingBottom: 8 },
  title: { color: '#fff', fontWeight: '700', fontSize: 18 },
  subtitle: { color: '#f5c84a', fontSize: 13, marginTop: 2 },
  right: {},
  iconsRow: { flexDirection: 'row' }
})

export default Header
