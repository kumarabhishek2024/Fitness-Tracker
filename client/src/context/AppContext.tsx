import {createContext} from 'react';
import {initialState} from '../types';


const AppContext = createContext(initialState);


export const AppProvider = ({children}: {children : React.ReactNode}) => {


    return  <AppContext.Provider>

            </AppContext.Provider>
}