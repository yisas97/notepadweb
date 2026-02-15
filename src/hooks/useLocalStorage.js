import { useEffect } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/localStorage'

export const useLocalStorage = (store) => {
  // Load initial data
  useEffect(() => {
    const savedData = loadFromStorage()
    if (savedData && savedData.notes) {
      store.setState({ notes: savedData.notes })
    }
  }, [])

  // Subscribe to store changes and save to localStorage
  useEffect(() => {
    const unsubscribe = store.subscribe((state) => {
      saveToStorage({ notes: state.notes })
    })

    return unsubscribe
  }, [])
}
