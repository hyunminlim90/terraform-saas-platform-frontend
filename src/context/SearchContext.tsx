import React from 'react';

import { GlobalContext } from '../context/GlobalContext';
import { SearchProviderProps, SearchContextType } from '../types/SearchContext'

export const SearchContext = React.createContext<SearchContextType>({
    resourceSearchTerm: '',
    setResourceSearchTerm: () => {},

    filteredResourceItems: []
});

export const SearchProvider = ({ children }: SearchProviderProps) => {

    const {        
        resource,

        tab
    } = React.useContext(GlobalContext);

    const [resourceSearchTerm, setResourceSearchTerm] = React.useState("");

    const filteredResourceItems: any[] = React.useMemo(() => {

        if (!resource || !tab || !(tab in resource)) return [];

        const tabKey = tab

        if (!resourceSearchTerm.trim()) return resource[tabKey] || [];

        const filtered = (resource[tabKey] as any[]).filter((item: any) => {

            return Object.entries(item?.tags || {})

                .map(([key, value]) => `${key} ${value}`)

                .join(" ") 
                
                .toLowerCase().includes(resourceSearchTerm.toLowerCase()
            )
        });

        return filtered;
    }, [resource, tab, resourceSearchTerm]);

    return (
        <SearchContext.Provider value={{
            resourceSearchTerm,
            setResourceSearchTerm,

            filteredResourceItems
        }}> 
            {children} 
        </SearchContext.Provider>
    );
};

export default SearchContext;
/**





 */