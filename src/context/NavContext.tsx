import React from 'react';

import { NavProviderProps } from '../types/NavContext';

export const NavContext = React.createContext({
    hoveredItem: null as string | null,
    setHoveredItem: (item: string | null) => {},
});

export const NavProvider = ({ children }: NavProviderProps) => {
    
    const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

    return (
        <NavContext.Provider value={{ hoveredItem, setHoveredItem }}>
            {children}
        </NavContext.Provider>
    );
};

export default NavContext;