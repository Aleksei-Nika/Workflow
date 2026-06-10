import { useReducer, createContext, useContext } from "react";

const initialState = {
    personalInfo : {
        fullName : '',
        email : '',
        phone : '',
        position : '',
    },
    experience : [{ id: 1, company: '', role: '', years: '' }],
    theme : 'classic'
};

export function cvReducer(state, action){
    switch (action.type) {
        case 'UPDATE_PERSONAL':
            return {
                ...state,
                personalInfo: {
                    ...state.personalInfo,
                    [action.payload.field]: action.payload.value
                }
            }
        
        case 'ADD_EXPERIENCE':
            const newId = Date.now();
            return {
                ...state,
                experience: [
                    ...state.experience,
                    {'id': newId, 'company': '', 'role': '', 'years': ''}
                ]
            }
        
            case 'UPDATE_EXPERIENCE':
                return{
                    ...state,
                    experience: state.experience.map(exp => 
                        exp.id === action.payload.id ? {...exp, [action.payload.field] : action.payload.value} : exp
                    )
                }

            case 'SET_THEME':
                return{
                    ...state,
                    theme: action.payload
                }

        default:
            return state;
    }
}

export function CVContext(){
    const Context = createContext(null);
    return (
        Context
    )
} 

export const CVProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cvReducer, initialState)

    return (
        <CVContext.Provider value = {{ state, dispatch }}>
            {children}
        </CVContext.Provider>
    )
}