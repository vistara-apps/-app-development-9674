import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

// Initial state
const initialState = {
  user: {
    id: null,
    email: null,
    isPremium: false,
    stripeCustomerId: null
  },
  appliances: [],
  repairSessions: [],
  currentSession: null,
  scanResult: null
};

// Action types
const ACTIONS = {
  SET_USER: 'SET_USER',
  ADD_APPLIANCE: 'ADD_APPLIANCE',
  START_REPAIR_SESSION: 'START_REPAIR_SESSION',
  UPDATE_REPAIR_SESSION: 'UPDATE_REPAIR_SESSION',
  SET_SCAN_RESULT: 'SET_SCAN_RESULT',
  SET_CURRENT_SESSION: 'SET_CURRENT_SESSION'
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };
    
    case ACTIONS.ADD_APPLIANCE:
      return { 
        ...state, 
        appliances: [...state.appliances, action.payload] 
      };
    
    case ACTIONS.START_REPAIR_SESSION:
      const newSession = {
        id: `session_${Date.now()}`,
        userId: state.user.id,
        applianceId: action.payload.applianceId,
        detectedIssue: action.payload.issue,
        status: 'scanning',
        startedAt: new Date().toISOString(),
        steps: action.payload.steps || [],
        currentStep: 0,
        paidAmount: 0
      };
      return {
        ...state,
        repairSessions: [...state.repairSessions, newSession],
        currentSession: newSession
      };
    
    case ACTIONS.UPDATE_REPAIR_SESSION:
      return {
        ...state,
        repairSessions: state.repairSessions.map(session =>
          session.id === action.payload.id 
            ? { ...session, ...action.payload.updates }
            : session
        ),
        currentSession: state.currentSession?.id === action.payload.id
          ? { ...state.currentSession, ...action.payload.updates }
          : state.currentSession
      };
    
    case ACTIONS.SET_SCAN_RESULT:
      return { ...state, scanResult: action.payload };
    
    case ACTIONS.SET_CURRENT_SESSION:
      return { ...state, currentSession: action.payload };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const actions = {
    setUser: (user) => dispatch({ type: ACTIONS.SET_USER, payload: user }),
    
    addAppliance: (appliance) => dispatch({ 
      type: ACTIONS.ADD_APPLIANCE, 
      payload: { ...appliance, id: `app_${Date.now()}` }
    }),
    
    startRepairSession: (applianceId, issue, steps) => dispatch({
      type: ACTIONS.START_REPAIR_SESSION,
      payload: { applianceId, issue, steps }
    }),
    
    updateRepairSession: (id, updates) => dispatch({
      type: ACTIONS.UPDATE_REPAIR_SESSION,
      payload: { id, updates }
    }),
    
    setScanResult: (result) => dispatch({ 
      type: ACTIONS.SET_SCAN_RESULT, 
      payload: result 
    }),
    
    setCurrentSession: (session) => dispatch({
      type: ACTIONS.SET_CURRENT_SESSION,
      payload: session
    })
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}