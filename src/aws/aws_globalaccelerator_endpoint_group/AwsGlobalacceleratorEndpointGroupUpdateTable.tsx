import React from 'react';

import { AwsColumnContext } from '../../context/AwsColumnContext';
import { AwsHandleContext } from '../../context/AwsHandleContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { SearchContext } from '../../context/SearchContext';

import AwsGlobalacceleratorEndpointGroupUpdateRows from './AwsGlobalacceleratorEndpointGroupUpdateRows';

const AwsGlobalacceleratorEndpointGroupUpdateTable: React.FC = () => {

    const { 

        /** 테이블 컬럼명 작성 */

        awsGlobalacceleratorEndpointGroupColumns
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

    // console.log("AwsGlobalacceleratorEndpointGroupUpdateTable 렌더링됨");
    return (
        <>
            <thead>
                <tr>
                    <th>Serial Number</th>
                    {

                        /** 컬럼 목록 랜더링부 컴포넌트 교체 */

                        awsGlobalacceleratorEndpointGroupColumns.map(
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

                                {/** 컬럼 목록 컴포넌트 교체 */}

                                <td colSpan={awsGlobalacceleratorEndpointGroupColumns.length + 1} style={{ textAlign: 'left', textIndent: '420px', padding: '10px' }}>
                                    <strong>No data available...</strong>
                                </td>
                            </tr>
                        )
                        :
                        (
                            paginate(filteredResourceItems, currentPage, itemsPerPage).map(

                                /** 첫번째 인자명 변경 및 컴포넌트 교체 */

                                (firstResource, index) => (
                                    <AwsGlobalacceleratorEndpointGroupUpdateRows
                                        key={index}
                                        index={index}
                                        rule={firstResource}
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

export default AwsGlobalacceleratorEndpointGroupUpdateTable;
