import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { SearchProviderProps, SearchContextType } from '../types/context/SearchContext'

import { GlobalContext } from '../context/GlobalContext';

export const SearchContext = React.createContext<SearchContextType>({
    searchTerm: '',
    setSearchTerm: () => {},

    filteredResourceItems: [],
    filteredDraftItems: [],
    filteredResourceFormItems: [],

    handleFormSearch: () => {}
});

export const SearchProvider = ({ children }: SearchProviderProps) => {

    const location = useLocation();

    const {        
        resource,

        tab,

        draftVersion,

        setCreateFormKeys,
        
        setCurrentFormIndex,

        setFormDefaultValuesMap
    } = React.useContext(GlobalContext);

    const [searchTerm, setSearchTerm] = React.useState('');

    React.useEffect(() => {
        setSearchTerm('');
    }, [location]);

    const filteredResourceItems: any[] = React.useMemo(() => {

        if (!resource || !tab || !(tab in resource)) return [];

        const tabKey = tab

        if (!searchTerm.trim()) return resource[tabKey] || [];

        const filtered = (resource[tabKey] as any[]).filter((item: any) => {

            return Object.entries(item?.tags || {})

                .map(([key, value]) => `${key} ${value}`)

                .join(" ") 
                
                .toLowerCase().includes(searchTerm.toLowerCase()
            )
        });

        return filtered;
    }, [resource, tab, searchTerm]);

    const filteredDraftItems: [string, any[]][] = React.useMemo(() => {

        if (!draftVersion || !tab || typeof draftVersion !== 'object') return [];

        if (!searchTerm.trim()) return Object.entries(draftVersion);
    
        const filtered = Object.entries(draftVersion).filter(([resourceSaveName, items]) => {
            
            return resourceSaveName
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
        });
    
        return filtered;
    }, [draftVersion, tab, searchTerm]);

    const filteredResourceFormItems: any[] = React.useMemo(() => {
        const allItems = resource?.[tab] ?? [];

        if (!searchTerm.trim()) { return allItems };
    
        return allItems.filter((item: any) => {
            return Object.entries(item?.tags || {})
                .map(([key, value]) => `${key} ${value}`)
                .join(" ")
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
        });
    }, [resource, tab, searchTerm]);

    const handleFormSearch = () => {
        const items = filteredResourceFormItems;

        const keys: number[] = [];
        const newFormDefaultValuesMap: Record<number, any> = {};

        items.forEach((item: any, i: number) => {
            const key = Date.now() + Math.random();
            keys.push(key);
            newFormDefaultValuesMap[key] = item;
        });

        setCreateFormKeys(keys);
        setFormDefaultValuesMap(newFormDefaultValuesMap);
        setCurrentFormIndex(0);
    }

    // console.log("SearchContext 렌더링됨");
    return (
        <SearchContext.Provider value={{
            searchTerm,
            setSearchTerm,

            filteredResourceItems,
            filteredDraftItems,
            filteredResourceFormItems,

            handleFormSearch
        }}> 
            {children} 
        </SearchContext.Provider>
    );
};

export default SearchContext;
