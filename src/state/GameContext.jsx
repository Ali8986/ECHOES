import { createContext, useContext, useEffect, useReducer, useRef } from 'react'
import { clearSave, createInitialState, gameReducer, hydrateSave, persistSave } from './gameState'

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const hydrated = useRef(false)
  const [state, dispatch] = useReducer(gameReducer, undefined, () => {
    const saved = hydrateSave()
    return saved ? { ...createInitialState(), ...saved, settings: { ...createInitialState().settings, ...saved.settings } } : createInitialState()
  })

  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true
      return
    }
    persistSave(state)
  }, [state])

  const newInvestigation = () => {
    clearSave()
    dispatch({ type: 'RESET' })
  }

  return <GameContext.Provider value={{ state, dispatch, newInvestigation }}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used within GameProvider')
  return context
}
