import React, { createContext, useReducer, useEffect } from 'react';

// 1. Estado Inicial
const initialState = {
  answers: {},      // Aquí se guardarán las respuestas de los 45 indicadores
  currentStep: 0,   // Guarda en qué dimensión/vista se quedó el usuario
  metadata: {}      // Para guardar el sector, tamaño, etc.
};

// 2. Reducer puro (como justificaste en la sección 4.3)
function assessmentReducer(state, action) {
  switch (action.type) {
    case 'SET_ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [action.payload.indicatorId]: action.payload.value }
      };
    case 'SET_METADATA':
      return { ...state, metadata: action.payload };
    case 'LOAD_SAVED_STATE':
      return action.payload; // Restaura el estado desde localStorage
    default:
      return state;
  }
}

// 3. Creación del Contexto
export const AssessmentContext = createContext();

// 4. Proveedor del Contexto
export const AssessmentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(assessmentReducer, initialState);

  // Efecto para cargar datos guardados al iniciar la app
  useEffect(() => {
    const savedState = localStorage.getItem('tfm_assessment_state');
    if (savedState) {
      dispatch({ type: 'LOAD_SAVED_STATE', payload: JSON.parse(savedState) });
    }
  }, []);

  // Efecto para guardar automáticamente cada vez que el estado cambia
  useEffect(() => {
    localStorage.setItem('tfm_assessment_state', JSON.stringify(state));
  }, [state]);

  return (
    <AssessmentContext.Provider value={{ state, dispatch }}>
      {children}
    </AssessmentContext.Provider>
  );
};