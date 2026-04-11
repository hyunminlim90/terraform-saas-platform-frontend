import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsRouteTableAssociationUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

    const {
        editableTd,

        handleInlineEdit
    } = React.useContext(AwsInlineEditingContext);

    const {
        currentPage
    } = React.useContext(AwsPaginationContext);

    const {
        toBoolean
    } = React.useContext(GlobalContext);

    // console.log("AwsRouteTableAssociationUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'gateway_id', rule.gateway_id || '', () => {}, '') }
            { editableTd(index, 'route_table_id', rule.route_table_id || '', () => {}, '') }
            { editableTd(index, 'subnet_id', rule.subnet_id || '', () => {}, '') }

        </tr>
    )
}

export default AwsRouteTableAssociationUpdateRows;
