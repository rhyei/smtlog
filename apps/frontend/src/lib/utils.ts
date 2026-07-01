import type { ClassValue } from 'clsx'
import type { Locale } from '@/providers'
import { clsx } from 'clsx'
import ky from 'ky'
import { twMerge } from 'tailwind-merge'

export async function fetchLocale(locale: Locale) {
  return ky.get(`/locales/${locale}.json`).json<Record<string, string>>()
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function startViewTransition(callback: () => void) {
  if (document.startViewTransition) document.startViewTransition(callback)
  else callback()
}

export function timeToMS(time: string) {
  const [hours = '0', minutes = '0'] = time.split(':')
  return (Number(hours) * 60 * 60 + Number(minutes) * 60) * 1000
}
