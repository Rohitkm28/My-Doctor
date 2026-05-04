import { useCallback, useState } from 'react'

export interface GeoState {
  lat: number | null
  lng: number | null
  loading: boolean
  error: string | null
}

const initial: GeoState = {
  lat: null,
  lng: null,
  loading: false,
  error: null,
}

export function useGeolocation() {
  const [state, setState] = useState<GeoState>(initial)

  const request = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setState((s) => ({
        ...s,
        error: 'Location is not supported in this browser.',
        loading: false,
      }))
      return
    }
    setState({ ...initial, loading: true })
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          loading: false,
          error: null,
        })
      },
      () => {
        setState({
          lat: null,
          lng: null,
          loading: false,
          error: 'Could not read your location. Check permissions or enter a city.',
        })
      },
      { enableHighAccuracy: false, maximumAge: 60_000, timeout: 12_000 },
    )
  }, [])

  const clear = useCallback(() => {
    setState(initial)
  }, [])

  return { ...state, request, clear }
}
