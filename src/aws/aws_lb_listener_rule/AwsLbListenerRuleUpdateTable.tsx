import React from 'react';

import { AwsColumnContext } from '../../context/AwsColumnContext';
import { AwsHandleContext } from '../../context/AwsHandleContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { SearchContext } from '../../context/SearchContext';

import AwsLbListenerRuleUpdateRows from './AwsLbListenerRuleUpdateRows';

const AwsLbListenerRuleUpdateTable: React.FC = () => {

    const { 
        awsLbListenerRuleColumns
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

    // console.log("AwsLbListenerRuleUpdateTable 렌더링됨");
    return (
        <>
            <thead>
                <tr>
                    <th>Serial Number</th>
                    {
                        awsLbListenerRuleColumns.map(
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
                                <td colSpan={awsLbListenerRuleColumns.length + 1} style={{ textAlign: 'left', textIndent: '420px', padding: '10px' }}>
                                    <strong>No data available...</strong>
                                </td>
                            </tr>
                        )
                        :
                        (
                            paginate(filteredResourceItems, currentPage, itemsPerPage).map(
                                (rule, index) => (
                                    <AwsLbListenerRuleUpdateRows
                                        key={index}
                                        index={index}
                                        rule={rule}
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

export default AwsLbListenerRuleUpdateTable;
