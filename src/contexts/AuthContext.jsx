import { createContext, useContext, useMemo, useReducer } from 'react'

const AuthContext = createContext(null)

const initialState = { user: null, status: 'idle' }

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.payload, status: 'authenticated' }
    case 'LOGOUT':
      return { user: null, status: 'idle' }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  const value = useMemo(
    () => ({
      user: state.user,
      status: state.status,
      isAuthenticated: state.status === 'authenticated',
      login: (name) => dispatch({ type: 'LOGIN', payload: { name } }),
      logout: () => dispatch({ type: 'LOGOUT' }),
    }),
    [state.user, state.status],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
