import React from 'react';

import { AwsColumnContext } from '../../context/AwsColumnContext';
import { AwsHandleContext } from '../../context/AwsHandleContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { SearchContext } from '../../context/SearchContext';

import AwsInstanceUpdateRows from './AwsInstanceUpdateRows';

const AwsInstanceUpdateTable: React.FC = () => {

    const { 
        awsInstanceColumns
    } = React.useContext(AwsColumnContext);

    const { 
        handleColumnCopy
    } = React.useContext(AwsHandleContext);

    const {
        currentPage,

        itemsPerPage,

        paginate
    } = React.useContext(AwsPaginationContext);

    const {
        filteredResourceItems
    } = React.useContext(SearchContext);

    // console.log("AwsInstanceUpdateTable 렌더링됨");
    return (
        <>
            <thead>
                <tr>
                    <th>Serial Number</th>
                    {
                        awsInstanceColumns.map(
                            (col, index) => (
                                <th
                                    key={index}
                                    onClick={
                                        (e) => {
                                            const rows = e.currentTarget.closest('table')?.querySelectorAll('tbody tr');
                                            if (rows) {
                                                handleColumnCopy(rows as NodeListOf<HTMLTableRowElement>, index + 1);
                                            }
                                        }
                                    }
                                    data-tooltip-id="th-edit-tooltip"
                                    data-tooltip-content="📋 컬럼 값 복사!"
                                    style={{
                                        cursor: 'pointer',
                                        textDecoration: 'underline dotted',
                                        textUnderlineOffset: '3px',
                                    }}
                                    dangerouslySetInnerHTML={{ __html: col }}
                                />
                            )
                        )
                    }
                </tr>
            </thead>
            <tbody>
                {
                    paginate(filteredResourceItems, currentPage, itemsPerPage).length === 0 ? 
                        (
                            <tr>
                                <td colSpan={awsInstanceColumns.length + 1} style={{ textAlign: 'left', textIndent: '420px', padding: '10px' }}>
                                    <strong>No data available...</strong>
                                </td>
                            </tr>
                        )
                        :
                        (
                            paginate(filteredResourceItems, currentPage, itemsPerPage).map(
                                (instance, index) => (
                                    <AwsInstanceUpdateRows
                                        key={index}
                                        index={index}
                                        rule={instance}
                                        itemsPerPage={itemsPerPage}
                                    />
                                )
                            )
                        )
                }
            </tbody>
        </>
    )
}

export default AwsInstanceUpdateTable;
