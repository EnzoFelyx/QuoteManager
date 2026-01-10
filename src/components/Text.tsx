import { colors, fontFamily } from '@/styles/theme'
import React from 'react'
import {
  Text as TextRN,
  TextProps,
  StyleSheet,
  TextStyle,
} from 'react-native'

type ThemeVariant = 'primary' | 'secondary'
type SizeVariant = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

type Props = TextProps & {
  children: React.ReactNode
  theme?: ThemeVariant
  size?: SizeVariant
  success?: boolean
  danger?: boolean
  sent?: boolean
  purple?: boolean
}

export function Text({
  children,
  theme = 'primary',
  size = 'sm',
  success = false,
  danger = false,
  sent = false,
  purple = false,
  style,
  ...rest
}: Props) {

  const composedStyle: TextStyle[] = [
    themeStyles[theme],
    sizeStyles[size],
    success && styles.success,
    danger && styles.danger,
    sent && styles.sent,
    purple && styles.purple,
    style as TextStyle,
  ].filter(Boolean) as TextStyle[]

  return (
    <TextRN {...rest} style={composedStyle}>
      {children}
    </TextRN>
  )
}

const styles = StyleSheet.create({
  success: {
    color: colors.success.dark,
  },
  danger: {
    color: colors.danger.dark,
  },
  sent: {
    color: colors.info.dark,
  },
  purple: {
    color: colors.purple.base,
  },
})

const themeStyles = StyleSheet.create({
  primary: {
    fontFamily: fontFamily.regular, color: colors.gray[700],
  },
  secondary: {
    fontFamily: fontFamily.bold, color: colors.gray[700],
  }
})

const sizeStyles = StyleSheet.create({
  xs: {
    fontSize: 12,
    lineHeight: 16,
  },
  sm: {
    fontSize: 14,
    lineHeight: 20,
  },
  md: {
    fontSize: 16,
    lineHeight: 24,
  },
  lg: {
    fontSize: 18,
    lineHeight: 26,
  },
  xl: {
    fontSize: 22,
    lineHeight: 34,
  },
  '2xl': {
    fontSize: 32,
    lineHeight: 50,
  }
})

