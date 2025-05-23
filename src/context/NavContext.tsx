import React from 'react';

import { NavProviderProps } from '../types/context/NavContext';

export const NavContext = React.createContext({
    hoveredItem: null as string | null,
    setHoveredItem: (item: string | null) => {},
});

export const NavProvider = ({ children }: NavProviderProps) => {
    
    const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

    // console.log("NavContext 렌더링됨");
    return (
        <NavContext.Provider value={{ hoveredItem, setHoveredItem }}>
            {children}
        </NavContext.Provider>
    );
};

export default NavContext;