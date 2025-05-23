import React from 'react';

import { AwsPaginationProviderProps, AwsPaginationContextType } from '../types/context/AwsPaginationContext'

export const AwsPaginationContext = React.createContext<AwsPaginationContextType>({
    currentPage: 1,
    setCurrentPage: () => {},

    itemsPerPage: 5,
    setItemsPerPage: () => {},

    paginate: () => []
});

export const AwsPaginationProvider = ({ children }: AwsPaginationProviderProps) => {

    const [currentPage, setCurrentPage]   = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(5);
    
    const paginate = <T,>(array: T[] | undefined, page: number, pageSize: number): T[] => {
        if (!array || !Array.isArray(array)) return [];

        const totalPages = Math.ceil(array.length / pageSize);
        
        if (page > totalPages) {
            page = totalPages;
        }
        
        const start = (page - 1) * pageSize;
        return array.slice(start, start + pageSize);
    };

    // console.log("AwsPaginationContext 렌더링됨");
    return (
        <AwsPaginationContext.Provider value={{
            currentPage,
            setCurrentPage,

            itemsPerPage,
            setItemsPerPage,

            paginate
        }}> 
            {children} 
        </AwsPaginationContext.Provider>
    );
};

export default AwsPaginationContext;
