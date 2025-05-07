import React from 'react';

import { AwsPaginationProviderProps, AwsPaginationContextType } from '../types/AwsPaginationContext'

import { GlobalContext } from '../context/GlobalContext';
import { SearchContext } from '../context/SearchContext';

export const AwsPaginationContext = React.createContext<AwsPaginationContextType>({
    currentPage: 1,
    setCurrentPage: () => {},

    paginate: () => []
});

export const AwsPaginationProvider = ({ children }: AwsPaginationProviderProps) => {

    const {
        resourceSearchTerm
    } = React.useContext(SearchContext);

    const {         
        resource,

        tab
    } = React.useContext(GlobalContext);

    const [currentPage, setCurrentPage] = React.useState(1);

    React.useEffect(() => {
        if (currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [resource, tab, resourceSearchTerm]);
    
    const paginate = <T,>(array: T[] | undefined, page: number, pageSize: number): T[] => {
        if (!array || !Array.isArray(array)) return [];
        const start = (page - 1) * pageSize;
        return array.slice(start, start + pageSize);
    };

    return (
        <AwsPaginationContext.Provider value={{
            currentPage,
            setCurrentPage,

            paginate
        }}> 
            {children} 
        </AwsPaginationContext.Provider>
    );
};

export default AwsPaginationContext;
