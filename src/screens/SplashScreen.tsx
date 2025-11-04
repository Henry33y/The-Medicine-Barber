import { useRouter } from 'expo-router'
import React, { useEffect } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { useSupabase } from '../context/SupabaseContext'

const SplashScreen: React.FC = () => {
  const router = useRouter()
  const { user, loading } = useSupabase()

  useEffect(() => {
    const t = setTimeout(() => {
      if (!loading && user) router.replace('/(tabs)')
      else router.replace('/auth')
    }, 1200)
    return () => clearTimeout(t)
  }, [loading, user, router])

  return (
    <View style={styles.container}>
      {/* Use existing asset name; logo.png didn't exist in assets/images */}
      <Image style={styles.logo} source={require('../../assets/images/react-logo.png')} />
      <Text style={styles.title}>The Medicine Barber</Text>
      <Text style={styles.tag}>Look Sharp. Feel Sharp.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  logo: { width: 120, height: 120, marginBottom: 18, resizeMode: 'contain' },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  tag: { color: '#f5c84a', marginTop: 6 },
})

export default SplashScreen
