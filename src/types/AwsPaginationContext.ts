export interface AwsPaginationProviderProps {
    children: React.ReactNode;
}

export interface AwsPaginationContextType {
    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;

    itemsPerPage: number;
    setItemsPerPage: React.Dispatch<React.SetStateAction<number>>;

    paginate: <T>(array: T[] | undefined, page: number, pageSize: number) => T[];
}
