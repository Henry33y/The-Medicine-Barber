import React from 'react'
import { GestureResponderEvent, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native'

type Props = {
  title: string
  onPress?: (e: GestureResponderEvent) => void
  variant?: 'primary' | 'danger' | 'ghost'
  style?: ViewStyle
  textStyle?: TextStyle
}

const UIButton: React.FC<Props> = ({ title, onPress, variant = 'primary', style, textStyle }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, variant === 'primary' ? styles.primary : variant === 'danger' ? styles.danger : styles.ghost, style]}>
      <Text style={[styles.text, variant === 'primary' ? styles.primaryText : variant === 'danger' ? styles.dangerText : styles.ghostText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#f5c84a',
  },
  danger: {
    backgroundColor: '#ff5a5f',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#222',
  },
  text: {
    fontWeight: '700',
  },
  primaryText: {
    color: '#000'
  },
  dangerText: {
    color: '#fff'
  },
  ghostText: {
    color: '#f5c84a'
  }
})

export default UIButton
