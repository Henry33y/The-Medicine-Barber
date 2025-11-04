import { Feather, AntDesign } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Header from '../components/Header'
import UIButton from '../components/UIButton'
import { useSupabase } from '../context/SupabaseContext'

const AuthScreen: React.FC = () => {
  const { signIn, signUp, sendMagicLink, signInWithProvider } = useSupabase()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [fullName, setFullName] = useState('')

  const submit = async () => {
    if (!email || !password) return Alert.alert('Please enter email and password')
    if (isRegister) {
      if (!fullName) return Alert.alert('Please enter your full name')
      const res = await signUp(email, password, fullName)
      if (res.error) return Alert.alert('Error', res.error.message || 'Sign up failed')
      Alert.alert('Success', 'Check your email to confirm your account')
    } else {
      const res = await signIn(email, password)
      if (res.error) {
        const msg = res.error.message || 'Unable to sign in'
        // Common Supabase message: "Email not confirmed" or similar
        if (msg.toLowerCase().includes('confirm') || msg.toLowerCase().includes('not confirmed') || msg.toLowerCase().includes('email not confirmed')) {
          Alert.alert('Email not confirmed', 'Your email address is not confirmed. Would you like to resend a magic link to sign in?', [
            { text: 'Resend', onPress: async () => {
              const sent = await sendMagicLink(email)
              if (sent?.error) return Alert.alert('Error', sent.error.message || 'Could not send link')
              Alert.alert('Sent', 'A sign-in link was sent to your email. Check your inbox.')
            }},
            { text: 'OK' }
          ])
          return
        }

        return Alert.alert('Login failed', msg)
      }

      router.replace('/(tabs)')
    }
  }

  return (
    <View style={styles.container}>
      <Header title="The Medicine Barber" subtitle="Look Sharp. Feel Sharp." />

      <View style={styles.cardWrap}>
        <View style={styles.card}>
          <View style={styles.segment}>
            <TouchableOpacity onPress={() => setIsRegister(false)} style={[styles.segmentBtn, !isRegister ? styles.segmentActive : null]}>
              <Text style={[styles.segmentText, !isRegister ? styles.segmentTextActive : null]}>Sign In</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsRegister(true)} style={[styles.segmentBtn, isRegister ? styles.segmentActive : null]}>
              <Text style={[styles.segmentText, isRegister ? styles.segmentTextActive : null]}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          {isRegister ? (
            <View style={styles.field}>
              <Text style={styles.label}>Full name</Text>
              <View style={styles.inputRow}>
                <Feather name="user" size={18} color="#f5c84a" style={{ marginRight: 10 }} />
                <TextInput placeholder="Your full name" placeholderTextColor="#888" value={fullName} onChangeText={setFullName} style={styles.inputInner} />
              </View>
            </View>
          ) : null}

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputRow}>
              <Feather name="mail" size={18} color="#f5c84a" style={{ marginRight: 10 }} />
              <TextInput placeholder="you@example.com" placeholderTextColor="#888" value={email} onChangeText={setEmail} style={styles.inputInner} autoCapitalize="none" />
            </View>
            <Text style={styles.help}>{"We'll send a magic link to sign you in."}</Text>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputRow}>
              <Feather name="lock" size={18} color="#f5c84a" style={{ marginRight: 10 }} />
              <TextInput placeholder="••••••••" placeholderTextColor="#888" secureTextEntry value={password} onChangeText={setPassword} style={styles.inputInner} />
            </View>
            <Text style={styles.help}>Use 8+ characters.</Text>
          </View>

          <UIButton title={isRegister ? 'Sign Up' : 'Sign In'} onPress={submit} />

          <TouchableOpacity style={styles.google} onPress={async () => {
            try {
              const res = await signInWithProvider('google')
              if (res?.error) return Alert.alert('Error', res.error.message || 'Google sign-in failed')
              // For OAuth, Supabase will redirect the browser/app to the provider.
              // On mobile, ensure your EXPO_PUBLIC_REDIRECT_URI is configured in Supabase.
            } catch (err: any) {
              Alert.alert('Error', err.message || String(err))
            }
          }}>
            <AntDesign name="google" size={18} color="#000" />
            <Text style={styles.googleText}>Continue with Google</Text>
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.forgot}>Forgot?</Text>
              <TouchableOpacity onPress={async () => {
                if (!email) return Alert.alert('Enter email to resend link')
                const sent = await sendMagicLink(email)
                if (sent?.error) return Alert.alert('Error', sent.error.message || 'Could not send link')
                Alert.alert('Sent', 'A sign-in link was sent to your email. Check your inbox.')
              }}>
                <Text style={styles.resend}>Resend link</Text>
              </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#000' },
  topBar: { marginTop: 24, paddingHorizontal: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appTitle: { color: '#fff', fontWeight: '700' },
  topIcons: { flexDirection: 'row' },
  topIcon: { color: '#fff', marginLeft: 12 },
  cardWrap: { padding: 18 },
  card: { backgroundColor: '#0b0b0b', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#161616' },
  segment: { flexDirection: 'row', backgroundColor: '#080808', borderRadius: 10, padding: 6, marginBottom: 14 },
  segmentBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  segmentActive: { backgroundColor: '#f5c84a' },
  segmentText: { color: '#ccc', fontWeight: '700' },
  segmentTextActive: { color: '#000' },
  field: { marginBottom: 12 },
  label: { color: '#ddd', marginBottom: 6, fontWeight: '600' },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#070707', borderRadius: 10, padding: 10, borderWidth: 1, borderColor: '#222' },
  inputIcon: { marginRight: 10, color: '#f5c84a' },
  inputInner: { color: '#fff', flex: 1 },
  help: { color: '#666', marginTop: 6, fontSize: 12 },
  primary: { backgroundColor: '#f5c84a', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  primaryText: { color: '#000', fontWeight: '800' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  forgot: { color: '#888' },
  resend: { color: '#f5c84a', fontWeight: '700' },
  google: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', paddingVertical: 10, borderRadius: 10, marginTop: 12 },
  googleText: { color: '#111', fontWeight: '700', marginLeft: 8 },
})

export default AuthScreen
