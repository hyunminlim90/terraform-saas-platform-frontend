import React from 'react';

import { EditableTdProps } from '../../types/EditableTdProps';

import { AwsInlineEditingContext } from '../../context/AwsInlineEditingContext';
import { AwsPaginationContext } from '../../context/AwsPaginationContext';
import { GlobalContext } from '../../context/GlobalContext';

const AwsEcsClusterUpdateRows: React.FC<EditableTdProps> = ({ index, rule, itemsPerPage }) => {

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

    // console.log("AwsEcsClusterUpdateRows 렌더링됨");
    return (
        <tr key={index}>
            <td>{String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}</td>

            { editableTd(index, 'tags.Name', rule.tags?.Name || '', () => {}, '') }

            {/** 테이블 바디 작업 (랜더 밸류 기능만) */}

            { editableTd(index, 'execute_kms_key_id', rule.execute_kms_key_id || '', () => {}, '') }
            { editableTd(index, 'logging', rule.logging || '', () => {}, '') }
            { editableTd(index, 'cloud_watch_encryption_enabled', rule.cloud_watch_encryption_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 'cloud_watch_log_group_name', rule.cloud_watch_log_group_name || '', () => {}, '') }
            { editableTd(index, 's3_bucket_name', rule.s3_bucket_name || '', () => {}, '') }
            { editableTd(index, 's3_bucket_encryption_enabled', rule.s3_bucket_encryption_enabled? 'true' : 'false', () => {}, '') }
            { editableTd(index, 's3_key_prefix', rule.s3_key_prefix || '', () => {}, '') }
            { editableTd(index, 'fargate_ephemeral_storage_kms_key_id', rule.fargate_ephemeral_storage_kms_key_id || '', () => {}, '') }
            { editableTd(index, 'storage_kms_key_id', rule.storage_kms_key_id || '', () => {}, '') }
            { editableTd(index, 'ecs_cluster_name', rule.ecs_cluster_name || '', () => {}, '') }
            { editableTd(index, 'region', rule.region || '', () => {}, '') }
            { editableTd(index, 'namespace', rule.namespace || '', () => {}, '') }
            { editableTd(index, 'setting_name', rule.setting_name?.join('\n') || '', () => {}, '') }
            { editableTd(index, 'setting_value', rule.setting_value?.join('\n') || '', () => {}, '') }
            
            { editableTd(index, 'tags', rule.tags? Object.entries(rule.tags).map(([key, value]) => { return `${key}{{__:__}}${value}` }).join('\n') : '', () => {}, '') }
        </tr>
    )
}

export default AwsEcsClusterUpdateRows;
