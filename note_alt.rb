=begin





5. [프론트] ⇢ 플랫폼 오픈을 목표로 하면 작업 속력와 안정성이 개선한다. ⭐




    ⤷ AWS 포함
        aws_ec2_managed_prefix_list    스네이크
        awsEc2ManagedPrefixList    카멜
        AwsEc2ManagedPrefixList    파스칼
        aws-ec2-managed-prefix-list    케밥

    ⤷ AWS 제외
        ec2_managed_prefix_list    스네이크
        ec2ManagedPrefixList    카멜
        Ec2ManagedPrefixList    파스칼
        ec2-managed-prefix-list    케밥


        ✝︎ ec2_managed_prefix_list - 2994 (5277) (maccy pin)

                       

        ✝︎ version.1 (maccy pin set-1)

        address_family (string)
        max_entries (number)
        name (string) : ec2_managed_prefix_list_name
        region (string)

        entry (multi block)
            ⤷ cidr (string) 🟢
            ⤷ description (string)

        tags (object)



        ✝︎ version.2 (maccy pin set-1)

        address_family (string)
        ec2_managed_prefix_list_name (string) ✏️
        region (string)
        max_entries (number)
        cidr (string[] ⧉)
        description (string[] ⧉)
        tags (object)



        ✝︎ 순수파라미터목록 (maccy pin set-1)

        address_family
        ec2_managed_prefix_list_name
        region
        max_entries
        cidr
        description


        











    (아코디언 분류) [🔗 6.4] ⇢ 아코디언 목록 남겨두기 ⭐

        Default
            ⤷ address_family (string)
            ⤷ ec2_managed_prefix_list_name (string)
            ⤷ max_entries (number)

        Entries
            ⤷ cidr (string[] ⧉)
            ⤷ description (string[] ⧉)

    (툴팁 헬퍼텍스트)

        ✨ 이 설명에 대한 문장을 두 문장으로 나눠서, 첫 번째 문장은 중요한 내용으로, 두 번째 문장은 덜 중요한 문장으로 영어로 포멀하게 줄래? (Primary/Secondary)




    (파라미터)

        address_family (string)
        ec2_managed_prefix_list_name (string)

        max_entries (number)

        cidr (string[] ⧉)
        description (string[] ⧉)








                        » (입력 폼)

                            ✨ 파라미터 version.2 활용한다.

                            ✝︎ (string) 🏷️ form-string

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        // label='required'
                                        label='optional'
                                        control={control}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText="{{__메인설명__}}"
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                
                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 문자열을 저장하여 개발자 도구에서 확인한다.

                            ✝︎ (select) 🏷️ form-select

                                ✨ 의존 리소스 참조 파라미터에 활용한다.

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_AWS포함_FOR_파라미터__}}
                                    {{__식별자_스네이크케이스_파라미터명__}}
                                    {{__필터_조건_파라미터명__}}
                                    {{__필터_조건_값__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <RefreshIcon
                                                style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                fontSize="small"
                                                onClick={() => { handleLoadResource('{{__카멜케이스_AWS포함_FOR_파라미터__}}'); }}
                                                titleAccess="Refresh resources"
                                            />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        control={control}
                                        type='select'
                                        helperText="{{__메인설명__}}"
                                        idPrefix={formId.toString()}
                                        options={
                                            [
                                                { id: '', name: 'None' },
                                                ...(defaultValues?.{{__스네이크케이스_파라미터명__}} ? [{ id: defaultValues.{{__스네이크케이스_파라미터명__}}, name: 'init' }] : []),
                                                ...(refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?? []).map((entity: any) => (
                                                    { 
                                                        id: entity?.{{__식별자_스네이크케이스_파라미터명__}} || '',
                                                        name: entity?.tags?.Name || 'No Name',
                                                        label: entity?.{{__필터_조건_파라미터명__}} ?? ''
                                                    }
                                                ))
                                            ]
                                            .map((option, index, self) => {
                                                const hasDuplicate = self.some(
                                                    (o, i) => i !== index && o.id === option.id && o.name !== 'init'
                                                );
                                                if (option.name === 'init' && hasDuplicate) { return null; }
                                                return option;
                                            })
                                            .filter(Boolean)
                                            .filter((option: any) => option.label !== '{{__필터_조건_값__}}')
                                            // .filter((option: any) => option.label === '{{__필터_조건_값__}}' || option.name === 'None')
                                        }
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 셀렉트를 지정하여 개발자 도구에서 확인한다.

                            ✝︎ (multi-select) 🏷️ form-multi-select

                                ✨ 의존 리소스 참조 파라미터에 활용한다.

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_AWS포함_FOR_파라미터__}}
                                    {{__식별자_스네이크케이스_파라미터명__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <RefreshIcon
                                                style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                fontSize="small"
                                                onClick={() => { handleLoadResource('{{__카멜케이스_AWS포함_FOR_파라미터__}}'); }}
                                                titleAccess="Refresh resources"
                                            />
                                        </Box>
                                    </Tooltip>

                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        control={control}
                                        type='multi-select'
                                        helperText='{{__메인설명__}}'
                                        idPrefix={formId.toString()}
                                        onChange={(e) => {
                                            const value = e.target.value as unknown as string[];
                                        
                                            let nextValue: string[];
                                        
                                            if (value.length > 1 && value.includes('')) {
                                                nextValue = value.filter(v => v !== '');
                                            } else {
                                                nextValue = value;
                                            }
                                            setValue('{{__스네이크케이스_파라미터명__}}', nextValue, { shouldDirty: true });
                                        }}
                                        options={
                                            [
                                                { id: '', name: 'None' },
                                                ...(defaultValues?.{{__스네이크케이스_파라미터명__}} ? defaultValues.{{__스네이크케이스_파라미터명__}}.map((id: any) => ({ id, name: 'init' })) : []),
                                                ...(refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?? []).map((entity: any) => (
                                                    { id: entity?.{{__식별자_스네이크케이스_파라미터명__}} || '', name: entity?.tags?.Name || 'No Name' }
                                                ))
                                            ]
                                            .map((option, index, self) => {
                                                const hasDuplicate = self.some(
                                                    (o, i) => i !== index && o.id === option.id && o.name !== 'init'
                                                );
                                                if (option.name === 'init' && hasDuplicate) { return null; }
                                                return option;
                                            })
                                            .filter(Boolean)
                                        }
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 셀렉트를 지정하여 개발자 도구에서 확인한다.

                            ✝︎ (textarea) 🏷️ form-textarea ⇢ 마킹 값 전체 치환

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        // label='required'
                                        label='optional'
                                        control={control}
                                        multiline={true}
                                        rows={4}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText="{{__메인설명__}}"
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiInputBase-input': {
                                                resize: 'vertical'
                                            },
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />

                                » (Json 전처리) 📌 textarea.json 타입의 경우 해당 (🤔❓ .sh 은 확인 필요)

                                    (주석)

                                        /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                                    (전처리 코드)

                                        {{__스네이크케이스_파라미터명__}}: formatJsonForTextarea(formData.{{__스네이크케이스_파라미터명__}}),

                                    ✨ reconfigure 실행 시 JSON.stringify 변환을 방지한다.

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 문자열을 저장하여 개발자 도구에서 확인한다.

                            ✝︎ (boolean) 🏷️ form-boolean

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        // label='required'
                                        label='optional'
                                        control={control}
                                        helperText="{{__메인설명__}}"
                                        type='switch'
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ true/false 저장하여 개발자 도구에서 확인한다.

                            ✝︎ (number) 🏷️ form-number

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__최대_입력값__}}
                                    {{__단위__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                » (ChatGPT)

                                    (최대 입력값) ⇢ 제한 없으면 999999

                                        ✨ 이 파라미터의 최대 정수 입력값은 몇인지 알 수 있을까? 

                                    (단위)

                                        ✨ 이 파라미터 입력 값의 정식 단위는 알 수 있을까? (UI 표시 용도)

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}'
                                        // label='required'
                                        label='optional'
                                        control={control}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === 'Escape') {
                                                e.preventDefault();
                                                (e.target as HTMLInputElement).blur();
                                            }
                                        }}
                                        helperText="{{__메인설명__}}"
                                        idPrefix={formId.toString()}
                                        type="number"
                                        htmlInputProps={{ 
                                            min: 0, 
                                            max: {{__최대_입력값__}},
                                            onWheel: (e) => e.currentTarget.blur(),
                                            onKeyDown: (e) => {
                                                if (['-', 'e', '+'].includes(e.key)) {
                                                    e.preventDefault();
                                                }
                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                    e.preventDefault();
                                                    (e.target as HTMLInputElement).blur();
                                                }
                                            }
                                        }}
                                        rules={{
                                            min: {
                                                value: 0,
                                                message: 'The minimum value is 0.',
                                            },
                                            max: {
                                                value: {{__최대_입력값__}},
                                                message: 'The maximum value is {{__최대_입력값__}} {{__단위__}}.'
                                            }
                                        }}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                marginBottom: '10px',
                                                // marginBottom: '20px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 최대 입력값 제한 기능을 확인한다.
                                    ✨ 숫자를 저장하여 개발자 도구에서 확인한다.

                            ✝︎ (list) 🏷️ form-list

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_파라미터명__}}
                                    {{__파스칼케이스_파라미터명__}}
                                    {{__파스칼케이스_아코디언명__}}
                                    {{__최대허용_추가버튼__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}
                                    {{__카멜케이스_AWS포함_FOR_파라미터__}}
                                    {{__필터_조건_파라미터명__}}
                                    {{__필터_조건_값__}}
                                    {{__식별자_스네이크케이스_파라미터명__}}

                                » (ChatGPT)

                                    (최대허용 추가버튼) ⇢ 제한 없으면 999999

                                        ✨ 이 파라미터는 최대 몇개까지 입력할 수 있는지 알 수 있을까? 

                                » (의존 리소스 참조 파라미터)

                                    ✨ multi block 이면서 의존 리소스 참조 파라미터인 경우 툴팁 컴포넌트를 교체한다. ⇢ (any[] ⧉) ♻︎

                                    (툴팁 컴포넌트 코드)

                                        <Tooltip 
                                            title={
                                                refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?
                                                    ( 
                                                        (refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?? [])
                                                            .filter((entity: any) => entity?.{{__필터_조건_파라미터명__}} !== '{{__필터_조건_값__}}')
                                                            .map((entity: any) => 
                                                                `${entity?.tags?.Name || 'No Name'} (${entity?.{{__식별자_스네이크케이스_파라미터명__}} || ''})`
                                                            )
                                                            .join('\n')
                                                            || 'No available resources found.'
                                                    )
                                                    :
                                                    'Click Refresh to load available resources.'
                                            }
                                            slotProps={{
                                                tooltip: { sx: { maxWidth: '700px', whiteSpace: 'pre-line', fontSize: '14px', lineHeight: 2, py: 0.6 }},
                                                popper: { modifiers: [{ name: 'offset', options: { offset: [0, -40] } }] }
                                            }}
                                        >
                                            <Box display="flex" alignItems="center">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    {{__스네이크케이스_파라미터명__}}
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('{{__카멜케이스_AWS포함_FOR_파라미터__}}'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    {
                                        {{__카멜케이스_파라미터명__}}Fields.map((field, index) => (
                                            <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                <ControlledTextField
                                                    name={`{{__스네이크케이스_파라미터명__}}.${index}.key`}
                                                    label='optional'
                                                    control={control}
                                                    onChange={(e) => {
                                                        {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key = e.target.value;
                                                    }}
                                                    onBlur={() => {
                                                        const value = {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key;
                                                    
                                                        handleFieldCommit([
                                                            { index, name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, value: value || '', setter: set{{__파스칼케이스_파라미터명__}}InputValues, ref: {{__카멜케이스_파라미터명__}}InputValuesRef }
                                                        ], setValue)
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === 'Escape') {
                                                            e.preventDefault();
                                                            (e.target as HTMLInputElement).blur();
                                                        }
                                                    }}
                                                    helperText={index === {{__카멜케이스_파라미터명__}}LastIndex ? `{{__메인설명__}} a maximum of {{__최대허용_추가버튼__}} items is allowed. (up to ${{{__최대허용_추가버튼__}} - {{__카멜케이스_파라미터명__}}InputValuesRef.current.length} more items can be added)` : undefined}
                                                    idPrefix={formId.toString()}
                                                    sx={{
                                                        '& .MuiFormHelperText-root': {
                                                            marginTop: '10px',
                                                            fontSize: '0.65rem'
                                                        }
                                                    }}
                                                />
                                                <Button
                                                    variant="outlined"
                                                    color="error"
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;
                                                            
                                                        if ({{__카멜케이스_파라미터명__}}Fields.length >= 2) {
                                                            {{__카멜케이스_파라미터명__}}Remove(index);
                                                                
                                                            {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(index, 1);
                                                                
                                                            set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                const newArr = [...prev];
                                                                newArr.splice(index, 1);
                                                                return newArr;
                                                            });
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={{{__카멜케이스_파라미터명__}}Fields.length === 1 || (index === 0 && {{__카멜케이스_파라미터명__}}Fields.length >= 2)}
                                                    sx={{
                                                        marginTop: '10px',
                                                        whiteSpace: 'nowrap',
                                                        height: 'fit-content',
                                                        textTransform: 'none'
                                                    }}
                                                    >
                                                        Remove
                                                </Button>
                                            </Box>  
                                        ))
                                    }
                                            
                                    <Button 
                                        onClick={() => {
                                            const activeElement = document.activeElement as HTMLElement | null;
                                            if ({{__카멜케이스_파라미터명__}}Fields.length < {{__최대허용_추가버튼__}}) {
                                                {{__카멜케이스_파라미터명__}}Append({ key: '', value: '' });
                                                
                                                {{__카멜케이스_파라미터명__}}InputValuesRef.current.push({ key: '', value: '' });
                                                    
                                                set{{__파스칼케이스_파라미터명__}}InputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                            }
                                            setTimeout(() => {
                                                if (activeElement) {
                                                    activeElement.focus();
                                                }
                                            }, 0);
                                        }}
                                        disabled={{{__카멜케이스_파라미터명__}}Fields.length === {{__최대허용_추가버튼__}}}
                                        sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '10px' }}
                                    >
                                        Add
                                    </Button>

                                » (필드 배열 관리)

                                    (주석)

                                        /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                                        /** form-end-usefieldarray */

                                        ✨ tags 파라미터를 사용하는지 확인한다.

                                    (필드 배열 코드) [🔗 6.4]

                                        const { 
                                            fields: {{__카멜케이스_파라미터명__}}Fields,
                                            append: {{__카멜케이스_파라미터명__}}Append,
                                            remove: {{__카멜케이스_파라미터명__}}Remove
                                        } = useFieldArray({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}'
                                        });
                                            
                                        const {{__카멜케이스_파라미터명__}}LastIndex      = {{__카멜케이스_파라미터명__}}Fields.length - 1;
                                        const {{__카멜케이스_파라미터명__}}InputValuesRef = React.useRef<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}InputValues, set{{__파스칼케이스_파라미터명__}}InputValues] = React.useState<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);

                                        // const {{__카멜케이스_파라미터명__}}ConditionalFields = (formData: any) => {
                                        //     return {{__카멜케이스_파라미터명__}}SwitchValues ? 
                                        //         [
                                        //             ...formData.{{__스네이크케이스_파라미터명__}}.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                                        //                 field: '', name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, type: 'manual', message: 'value is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen
                                        //             }))
                                        //         ]
                                        //         :
                                        //         []
                                        // }

                                    » (역직렬화)

                                        (주석)

                                            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                                        (역직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}),

                                    » (직렬화)

                                        (주석)

                                            /** Transform useFieldArray data and conditionally export values (default or actual values) */

                                        » (직렬화 코드)

                                            ✝︎ (normal)

                                                {{__스네이크케이스_파라미터명__}}: filterParams(serializeKeyParams(formData?.{{__스네이크케이스_파라미터명__}})),

                                            ✝︎ (zipmap block) ⧉

                                                {{__스네이크케이스_파라미터명__}}: filterKeepEmpty(serializeKeyParams(formData?.{{__스네이크케이스_파라미터명__}})),

                                    » (setError)

                                        (주석)

                                            /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                                        (검증 코드)

                                            // ...{{__카멜케이스_파라미터명__}}ConditionalFields(formData),

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 추가 버튼 제한 기능을 확인한다.
                                    ✨ 두 번째 요소에 빈 문자열을 저장하여 개발자 도구에서 유지 또는 제거하는지 확인한다.

                            ✝︎ (object) 🏷️ form-object

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_파라미터명__}}
                                    {{__파스칼케이스_파라미터명__}}
                                    {{__파스칼케이스_아코디언명__}}
                                    {{__파스칼케이스_띄어쓰기_파라미터명__}}
                                    {{__최대허용_추가버튼__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}

                                » (ChatGPT)

                                    (최대허용 추가버튼) ⇢ 제한 없으면 999999

                                        ✨ 이 파라미터는 최대 몇개까지 입력할 수 있는지 알 수 있을까? 

                                (템플릿 코드)

                                    <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                        
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}_for_trigger'
                                        label='{{__파스칼케이스_띄어쓰기_파라미터명__}} setting'
                                        control={control}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            set{{__파스칼케이스_파라미터명__}}SwitchValues(e.target.checked);
                                        }}
                                        type='switch'
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    
                                    {
                                        {{__카멜케이스_파라미터명__}}SwitchValues ? (
                                            <>
                                                {
                                                    {{__카멜케이스_파라미터명__}}Fields.map((field, index) => (
                                                        <Box key={field.id} display="flex" alignItems="flex-start" gap={2}>
                                                            <ControlledTextField
                                                                name={`{{__스네이크케이스_파라미터명__}}.${index}.key`}
                                                                label='required'
                                                                control={control}
                                                                onChange={(e) => {
                                                                    {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key = e.target.value;
                                                                }}
                                                                onBlur={() => {
                                                                    const value = {{__카멜케이스_파라미터명__}}InputValuesRef.current[index].key;
                                            
                                                                    handleFieldCommit([
                                                                        { index, name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, value: value || '', setter: set{{__파스칼케이스_파라미터명__}}InputValues, ref: {{__카멜케이스_파라미터명__}}InputValuesRef }
                                                                    ], setValue)
                                                                }}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={index === {{__카멜케이스_파라미터명__}}LastIndex ? '{{__메인설명__}}' : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <ControlledTextField
                                                                name={`{{__스네이크케이스_파라미터명__}}.${index}.value`}
                                                                label='optional'
                                                                control={control}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter' || e.key === 'Escape') {
                                                                        e.preventDefault();
                                                                        (e.target as HTMLInputElement).blur();
                                                                    }
                                                                }}
                                                                helperText={index === {{__카멜케이스_파라미터명__}}LastIndex ? `(Up to ${{{__최대허용_추가버튼__}} - {{__카멜케이스_파라미터명__}}InputValuesRef.current.length} can be added)` : undefined}
                                                                idPrefix={formId.toString()}
                                                                sx={{
                                                                    '& .MuiFormHelperText-root': {
                                                                        marginTop: '10px',
                                                                        fontSize: '0.65rem'
                                                                    }
                                                                }}
                                                            />
                                                            <Button
                                                                variant="outlined"
                                                                color="error"
                                                                onClick={() => {
                                                                    const activeElement = document.activeElement as HTMLElement | null;
                                                    
                                                                    if ({{__카멜케이스_파라미터명__}}Fields.length >= 2) {
                                                                        {{__카멜케이스_파라미터명__}}Remove(index);
                                                        
                                                                        {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(index, 1);
                                                            
                                                                        set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                            const newArr = [...prev];
                                                                            newArr.splice(index, 1);
                                                                            return newArr;
                                                                        });
                                                                    }
                                                                    setTimeout(() => {
                                                                        if (activeElement) {
                                                                            activeElement.focus();
                                                                        }
                                                                    }, 0);
                                                                }}
                                                                disabled={{{__카멜케이스_파라미터명__}}Fields.length === 1 || (index === 0 && {{__카멜케이스_파라미터명__}}Fields.length >= 2)}
                                                                sx={{
                                                                    marginTop: '10px',
                                                                    whiteSpace: 'nowrap',
                                                                    height: 'fit-content',
                                                                    textTransform: 'none'
                                                                }}
                                                                >
                                                                    Remove
                                                            </Button>
                                                        </Box>
                                                    ))
                                                }
                                            
                                                <Button 
                                                    onClick={() => {
                                                        const activeElement = document.activeElement as HTMLElement | null;
                                                
                                                        const len = {{__카멜케이스_파라미터명__}}Fields.length;
                                                
                                                        if (len <= {{__최대허용_추가버튼__}} -1) {
                                                            {{__카멜케이스_파라미터명__}}Append({ key: '', value: '' });
                                                
                                                            {{__카멜케이스_파라미터명__}}InputValuesRef.current.push({ key: '', value: '' });
                                                            
                                                            set{{__파스칼케이스_파라미터명__}}InputValues((prev) => [ ...prev, { key: '', value: '' } ]);
                                                        }
                                                        setTimeout(() => {
                                                            if (activeElement) {
                                                                activeElement.focus();
                                                            }
                                                        }, 0);
                                                    }}
                                                    disabled={{{__카멜케이스_파라미터명__}}Fields.length >= {{__최대허용_추가버튼__}} }
                                                    sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: '20px' }}
                                                >
                                                    Add
                                                </Button>
                                            </>
                                        )
                                        :
                                        <Box></Box>
                                    }

                                » (필드 배열 관리)

                                    (주석)

                                        /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                                        /** form-end-usefieldarray */

                                        ✨ tags 파라미터를 사용하는지 확인한다.

                                    (필드 배열 코드) [🔗 6.4]

                                        const { 
                                            fields: {{__카멜케이스_파라미터명__}}Fields,
                                            append: {{__카멜케이스_파라미터명__}}Append,
                                            remove: {{__카멜케이스_파라미터명__}}Remove
                                        } = useFieldArray({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}'
                                        });
                                        
                                        const {{__카멜케이스_파라미터명__}}LastIndex                           = {{__카멜케이스_파라미터명__}}Fields.length - 1;
                                        const {{__카멜케이스_파라미터명__}}InputValuesRef                      = React.useRef<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}InputValues, set{{__파스칼케이스_파라미터명__}}InputValues]   = React.useState<{ key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}SwitchValues, set{{__파스칼케이스_파라미터명__}}SwitchValues] = React.useState<boolean>(defaultFormValues?.{{__스네이크케이스_파라미터명__}}_for_trigger || false);
                                        
                                        // const {{__카멜케이스_파라미터명__}}ConditionalFields = (formData: any) => {
                                        //     return {{__카멜케이스_파라미터명__}}SwitchValues ? 
                                        //         [
                                        //             ...formData.{{__스네이크케이스_파라미터명__}}.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                                        //                 field: '', name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen
                                        //             }))
                                        //         ]
                                        //         :
                                        //         []
                                        // }

                                    » (역직렬화)

                                        (주석)

                                            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                                        (역직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}: parseObjectToParams(formData?.{{__스네이크케이스_파라미터명__}}),
                                            {{__스네이크케이스_파라미터명__}}_for_trigger: safeArray(formData?.{{__스네이크케이스_파라미터명__}}).some((value: any) => isMeaningfulValue(value)),

                                    » (직렬화)

                                        (주석)

                                            /** Transform useFieldArray data and conditionally export values (default or actual values) */

                                        (직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}: isDuplicateMode || {{__카멜케이스_파라미터명__}}SwitchValues ?
                                                serializeArrayToParams(formData?.{{__스네이크케이스_파라미터명__}}) : {},

                                    » (setError)

                                        (주석)

                                            /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                                        (검증 코드)

                                            // ...{{__카멜케이스_파라미터명__}}ConditionalFields(formData),

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 추가 버튼 제한 기능을 확인한다.
                                    ✨ 두 요소에 빈 데이터 저장하여 개발자 도구에서 빈 객체를 확인한다.
                                    ✨ 두 번째 요소에 빈 데이터 저장하여 개발자 도구에서 유지하는지 확인한다. [🔗 6.4]
                                    ✨ 스위치를 false 로 저장하여 개발자 도구에서 빈 객체를 확인한다.

                            ✝︎ (object[]) 🏷️ form-object[]

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_파라미터명__}}
                                    {{__파스칼케이스_파라미터명__}}
                                    {{__파스칼케이스_띄어쓰기_파라미터명__}}
                                    {{__파스칼케이스_아코디언명__}}
                                    {{__최대허용_엔티티_추가버튼__}}
                                    {{__최대허용_추가버튼__}}
                                    {{__툴팁__}}
                                    {{__메인설명__}}

                                » (ChatGPT)

                                    (최대허용 엔티티 추가버튼)

                                        ✨ 미구현

                                    (최대허용 추가버튼) ⇢ 제한 없으면 999999

                                        ✨ 이 파라미터는 최대 몇개까지 입력할 수 있는지 알 수 있을까? 

                                (템플릿 코드)

                                    <Tooltip title="To configure for the {{__파스칼케이스_띄어쓰기_파라미터명__}}, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                                
                                                <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                
                                                (---미 사용 시 제거---)
                                                <Box component="span" sx={{ fontSize: '0.75rem', marginLeft: '4px', marginTop: '15px', display: 'block' }}>
                                                    <Box component="span" sx={{ color: 'red' }}>
                                                        🔔 Use 'aws_ebs_volume' to modify existing volumes.
                                                    </Box>{' '}
                                                    <Box component="span" >
                                                        Ignore this message when creating a new volume. (ignore_changes registered)
                                                    </Box>
                                                </Box>
                                                (---미 사용 시 제거---)
                                                    
                                            </Box>
                                        </Box>
                                    </Tooltip>
                                    
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}_for_trigger'
                                        label='{{__파스칼케이스_띄어쓰기_파라미터명__}} setting'
                                        control={control}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            set{{__파스칼케이스_파라미터명__}}SwitchValues(e.target.checked);
                                        }}
                                        type='switch'
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    
                                    {
                                        {{__카멜케이스_파라미터명__}}SwitchValues ? (
                                            <>
                                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                                        
                                                    <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>{{__스네이크케이스_파라미터명__}}</span> entity</Typography>
                                                        
                                                    <IconButton 
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if ({{__카멜케이스_파라미터명__}}CountFields.length < {{__최대허용_엔티티_추가버튼__}}) {
                                                                const newIndex = {{__카멜케이스_파라미터명__}}CountFields.length;
                                        
                                                                const insertAt = {{__카멜케이스_파라미터명__}}Fields.findIndex((f) => Number(f.customId) > newIndex);
                                                                const targetInsertIndex = insertAt !== -1 ? insertAt : {{__카멜케이스_파라미터명__}}Fields.length;
                                        
                                                                {{__카멜케이스_파라미터명__}}Insert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                                {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                                set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                    const newArr = [...prev];
                                                                    newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                                    return newArr;
                                                                });
                                            
                                                                {{__카멜케이스_파라미터명__}}CountAppend({ key: '', value: '' });
                                                            }
                                            
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={{{__카멜케이스_파라미터명__}}CountFields.length === {{__최대허용_엔티티_추가버튼__}}}
                                                        sx={{
                                                            width: 36,
                                                            height: 36,
                                                            padding: 0,
                                                            borderRadius: '8px',
                                                            minWidth: 0,
                                                            '&:hover': {
                                                                backgroundColor: 'rgba(0, 0, 0, 0.05)'
                                                            }
                                                        }}
                                                    >
                                                        <AddBoxIcon />
                                                    </IconButton>
                                                </Box>
                                            
                                                {
                                                    {{__카멜케이스_파라미터명__}}CountFields.map((field, index) => (
                                                        <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                            
                                                            <Box display="flex" alignItems="center">
                                                
                                                                <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                                    <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                            {{__스네이크케이스_파라미터명__}}[{index}]
                                                                        </Box>
                                                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                                    </Box>
                                                                </Tooltip>
                                                
                                                                <IconButton
                                                                    color="error"
                                                                    onClick={() => {
                                                                        const activeElement = document.activeElement as HTMLElement | null;
                                                    
                                                                        if ({{__카멜케이스_파라미터명__}}CountFields.length >= 2) {
                                                                            const currentValues = getValues('{{__스네이크케이스_파라미터명__}}');
                                                                            const target{{__파스칼케이스_파라미터명__}}Indexes = {{__카멜케이스_파라미터명__}}Fields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                                        
                                                                            let updatedValues = [...currentValues];
                                                                            for (let i = target{{__파스칼케이스_파라미터명__}}Indexes.length - 1; i >= 0; i--) { updatedValues.splice(target{{__파스칼케이스_파라미터명__}}Indexes[i], 1) }
                                                                            updatedValues = shiftKeys(index, updatedValues);
                                                        
                                                                            {{__카멜케이스_파라미터명__}}InputValuesRef.current = updatedValues;
                                                                            set{{__파스칼케이스_파라미터명__}}InputValues([...updatedValues]);
                                                                            for (let i = {{__카멜케이스_파라미터명__}}Fields.length - 1; i >= 0; i--) { {{__카멜케이스_파라미터명__}}Remove(i); }
                                                                            updatedValues.forEach((item) => { {{__카멜케이스_파라미터명__}}Append(item); });
                                                        
                                                                            {{__카멜케이스_파라미터명__}}CountRemove(index);
                                                                        }
                                                                        setTimeout(() => {
                                                                            if (activeElement) {
                                                                                activeElement.focus();
                                                                            }
                                                                        }, 0);
                                                                    }}
                                                                    disabled={{{__카멜케이스_파라미터명__}}CountFields.length === 1 || (index === 0 && {{__카멜케이스_파라미터명__}}CountFields.length >= 2)}
                                                                    sx={{
                                                                        whiteSpace: 'nowrap',
                                                                        height: 'fit-content'
                                                                    }}
                                                                    >
                                                                        <DeleteIcon />
                                                                </IconButton>
                                                            </Box>
                                                            
                                                            {
                                                                {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                                        <ControlledTextField
                                                                            name={`{{__스네이크케이스_파라미터명__}}.${innerField.originalIndex}.key`}
                                                                            // label={'required'}
                                                                            label={'optional'}
                                                                            control={control}
                                                                            onKeyDown={(e) => {
                                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                                    e.preventDefault();
                                                                                    (e.target as HTMLInputElement).blur();
                                                                                }
                                                                            }}
                                                                            helperText={innerIndex === {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `{{__메인설명__}}` : undefined}
                                                                            idPrefix={formId.toString()}
                                                                            sx={{
                                                                                '& .MuiFormHelperText-root': {
                                                                                    marginTop: '10px',
                                                                                    fontSize: '0.65rem'
                                                                                }
                                                                            }}
                                                                        />
                                                                        <ControlledTextField
                                                                            name={`{{__스네이크케이스_파라미터명__}}.${innerField.originalIndex}.value`}
                                                                            label={'optional'}
                                                                            control={control}
                                                                            onKeyDown={(e) => {
                                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                                    e.preventDefault();
                                                                                    (e.target as HTMLInputElement).blur();
                                                                                }
                                                                            }}
                                                                            helperText={innerIndex === {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `(Up to ${{{__최대허용_추가버튼__}} - {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
                                                                            idPrefix={formId.toString()}
                                                                            sx={{
                                                                                '& .MuiFormHelperText-root': {
                                                                                    marginTop: '10px',
                                                                                    fontSize: '0.65rem'
                                                                                }
                                                                            }}
                                                                        />
                                                                        <Button
                                                                            variant="outlined"
                                                                            color="error"
                                                                            onClick={() => {
                                                                                const activeElement = document.activeElement as HTMLElement | null;
                                                                
                                                                                const filteredWithOriginalIdx = {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                                const target = filteredWithOriginalIdx[innerIndex];
                                                                    
                                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                                    {{__카멜케이스_파라미터명__}}Remove(target.originalIndex);
                                                                                    {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(target.originalIndex, 1);
                                                                                    set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                                        const newArr = [...prev];
                                                                                        newArr.splice(target.originalIndex, 1);
                                                                                        return newArr;
                                                                                    });
                                                                                }
                                                                                setTimeout(() => {
                                                                                    if (activeElement) {
                                                                                        activeElement.focus();
                                                                                    }
                                                                                }, 0);
                                                                            }}
                                                                            disabled={{{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
                                                                            sx={{
                                                                                marginTop: '10px',
                                                                                whiteSpace: 'nowrap',
                                                                                height: 'fit-content',
                                                                                textTransform: 'none'
                                                                            }}
                                                                            >
                                                                                Remove
                                                                        </Button>
                                                                    </Box>
                                                                ))
                                                            }
                                                            
                                                            <Button
                                                                onClick={() => {
                                                                    const activeElement = document.activeElement as HTMLElement | null;
                                                            
                                                                    const filteredWithOriginalIdx = {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                            
                                                                    if (filteredWithOriginalIdx.length < {{__최대허용_추가버튼__}}) {
                                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                            :
                                                                            {{__카멜케이스_파라미터명__}}Fields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                                {{__카멜케이스_파라미터명__}}Fields.findIndex((field) => Number(field.customId) > index)
                                                                                :
                                                                                {{__카멜케이스_파라미터명__}}Fields.length;
                                                                    
                                                                        {{__카멜케이스_파라미터명__}}Insert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                                        
                                                                        {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                                
                                                                        set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                            const newArr = [...prev];
                                                                            newArr.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                            return newArr;
                                                                        });
                                                                    }
                                                                    setTimeout(() => {
                                                                        if (activeElement) {
                                                                            activeElement.focus();
                                                                        }
                                                                    }, 0);
                                                                }}
                                                                disabled={{{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === {{__최대허용_추가버튼__}}}
                                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === {{__카멜케이스_파라미터명__}}CountFields.length - 1 ? '20px' : '0px' }}
                                                            >
                                                                Add
                                                            </Button>
                                                        </Box>
                                                    ))
                                                }
                                            </>
                                        )
                                        :
                                        <><Box></Box></>
                                    }

                                » (필드 배열 관리)

                                    (주석)

                                        /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                                        /** form-end-usefieldarray */

                                        ✨ tags 파라미터를 사용하는지 확인한다.

                                    (필드 배열 코드) [🔗 6.4]

                                        const { 
                                            fields: {{__카멜케이스_파라미터명__}}CountFields,
                                            append: {{__카멜케이스_파라미터명__}}CountAppend,
                                            remove: {{__카멜케이스_파라미터명__}}CountRemove
                                        } = useFieldArray({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}_count'
                                        });
                                            
                                        const {
                                            fields: {{__카멜케이스_파라미터명__}}Fields,
                                            append: {{__카멜케이스_파라미터명__}}Append,
                                            insert: {{__카멜케이스_파라미터명__}}Insert,
                                            remove: {{__카멜케이스_파라미터명__}}Remove
                                        } = useFieldArray<{
                                            {{__스네이크케이스_파라미터명__}}: {
                                                customId?: number;
                                                key: string;
                                                value: string;
                                                id?: string; // useFieldArray 에서 자동으로 관리하는 키.
                                            }[];
                                        }, '{{__스네이크케이스_파라미터명__}}'>
                                        ({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}'
                                        });

                                        const {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx = {{__카멜케이스_파라미터명__}}Fields.map((field, originalIndex) => ({ ...field, originalIndex }));
                                        const {{__카멜케이스_파라미터명__}}InputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ customId: 0, key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}InputValues, set{{__파스칼케이스_파라미터명__}}InputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ customId: 0, key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}SwitchValues, set{{__파스칼케이스_파라미터명__}}SwitchValues] = React.useState<boolean>(defaultFormValues?.{{__스네이크케이스_파라미터명__}}_for_trigger || false);

                                        // const {{__카멜케이스_파라미터명__}}ConditionalFields = (formData: any) => {
                                        //     return {{__카멜케이스_파라미터명__}}SwitchValues ? 
                                        //         [
                                        //             ...formData.{{__스네이크케이스_파라미터명__}}.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                                        //                 field: '', name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen
                                        //             }))
                                        //         ]
                                        //         :
                                        //         []
                                        // }

                                    » (역직렬화)

                                        (주석)

                                            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                                        (역직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}_count: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
                                            {{__스네이크케이스_파라미터명__}}: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'customIdArrayObjects'),
                                            {{__스네이크케이스_파라미터명__}}_for_trigger: safeArray(formData?.{{__스네이크케이스_파라미터명__}}).some((value: any) => isMeaningfulValue(value)),

                                    » (직렬화)

                                        (주석)

                                            /** Transform useFieldArray data and conditionally export values (default or actual values) */

                                        (직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}: isDuplicateMode || {{__카멜케이스_파라미터명__}}SwitchValues ?
                                                serializeKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'customIdArrayObjects') : [],

                                    » (setError)

                                        (주석)

                                            /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                                        (검증 코드)

                                            // ...{{__카멜케이스_파라미터명__}}ConditionalFields(formData),

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 엔티티 추가 버튼 제한 기능을 확인한다.
                                    ✨ 추가 버튼 제한 기능을 확인한다.
                                    ✨ 두 엔티티에 빈 데이터를 저장하여 개발자 도구에서 두 빈 객체가 리스트에 저장을 확인한다.
                                    ✨ 두 엔티티에 테스트 데이터를 저장하여 개발자 도구에서 유지하는지 확인한다. [🔗 6.4]
                                    ✨ 스위치를 false 로 저장하여 개발자 도구에서 빈 리스트를 확인한다.

                            ✝︎ (<string[]>[]) 🏷️ form-<string[]>[]

                                (마킹 값 치환)

                                    {{__스네이크케이스_파라미터명__}}
                                    {{__카멜케이스_파라미터명__}}
                                    {{__파스칼케이스_파라미터명__}}
                                    {{__파스칼케이스_띄어쓰기_파라미터명__}}
                                    {{__파스칼케이스_아코디언명__}}
                                    {{__최대허용_엔티티_추가버튼__}}
                                    {{__최대허용_추가버튼__}}
                                    {{__메인설명__}}
                                    {{__툴팁__}}
                                    {{__카멜케이스_AWS포함_FOR_파라미터__}}
                                    {{__필터_조건_파라미터명__}}
                                    {{__필터_조건_값__}}
                                    {{__식별자_스네이크케이스_파라미터명__}}

                                » (ChatGPT)

                                    (최대허용 엔티티 추가버튼)

                                        ✨ 미구현

                                    (최대허용 추가버튼) ⇢ 제한 없으면 999999

                                        ✨ 이 파라미터는 최대 몇개까지 입력할 수 있는지 알 수 있을까? 

                                » (의존 리소스 참조 파라미터)

                                    ✨ multi block 이면서 의존 리소스 참조 파라미터인 경우 툴팁 컴포넌트를 교체한다. ⇢ (<string[]>[] ⧉) ♻︎

                                    (툴팁 컴포넌트 코드) ⇢ '의존 리소스 참조 파라미터 툴팁 교체 부분' 검색

                                        <Tooltip 
                                            title={
                                                refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?
                                                    ( 
                                                        (refreshResource?.{{__카멜케이스_AWS포함_FOR_파라미터__}} ?? [])
                                                            .filter((entity: any) => entity?.{{__필터_조건_파라미터명__}} !== '{{__필터_조건_값__}}')
                                                            .map((entity: any) => 
                                                                `${entity?.tags?.Name || 'No Name'} (${entity?.{{__식별자_스네이크케이스_파라미터명__}} || ''})`
                                                            )
                                                            .join('\n')
                                                            || 'No available resources found.'
                                                    )
                                                    :
                                                    'Click Refresh to load available resources.'
                                            }
                                            slotProps={{
                                                tooltip: { sx: { maxWidth: '700px', whiteSpace: 'pre-line', fontSize: '14px', lineHeight: 2, py: 0.6 }},
                                                popper: { modifiers: [{ name: 'offset', options: { offset: [0, -40] } }] }
                                            }}
                                        >
                                            <Box display="flex" alignItems="center" width="100%">
                                                <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                    {{__스네이크케이스_파라미터명__}}[{index}]
                                                </Box>
                                                <RefreshIcon
                                                    style={{ cursor: 'pointer', margin: '3px 0px 0px 10px', verticalAlign: 'middle' }}
                                                    fontSize="small"
                                                    onClick={() => { handleLoadResource('{{__카멜케이스_AWS포함_FOR_파라미터__}}'); }}
                                                    titleAccess="Refresh resources"
                                                />
                                            </Box>
                                        </Tooltip>

                                (템플릿 코드)

                                    <Tooltip title="To configure for the {{__파스칼케이스_띄어쓰기_파라미터명__}}, please enable the switch below." slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                        <Box display="flex" alignItems="center">
                                            <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px' }}>
                                                {{__스네이크케이스_파라미터명__}}
                                            </Box>
                                            <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                        </Box>
                                    </Tooltip>
                                    
                                    <ControlledTextField
                                        name='{{__스네이크케이스_파라미터명__}}_for_trigger'
                                        label='{{__파스칼케이스_띄어쓰기_파라미터명__}} setting'
                                        control={control}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            set{{__파스칼케이스_파라미터명__}}SwitchValues(e.target.checked);
                                        }}
                                        type='switch'
                                        idPrefix={formId.toString()}
                                        sx={{
                                            '& .MuiFormHelperText-root': {
                                                marginTop: '10px',
                                                fontSize: '0.65rem'
                                            }
                                        }}
                                    />
                                    
                                    {
                                        {{__카멜케이스_파라미터명__}}SwitchValues ? (
                                            <>
                                                <Box display="flex" alignItems="center" justifyContent="center" gap={1} sx={{ mt: '5px' }}>
                                                        
                                                    <Typography>Click right to add <span style={{ fontWeight: 'bold' }}>{{__스네이크케이스_파라미터명__}}</span> entity</Typography>
                                                        
                                                    <IconButton 
                                                        onClick={() => {
                                                            const activeElement = document.activeElement as HTMLElement | null;
                                        
                                                            if ({{__카멜케이스_파라미터명__}}CountFields.length < {{__최대허용_엔티티_추가버튼__}}) {
                                                                const newIndex = {{__카멜케이스_파라미터명__}}CountFields.length;
                                        
                                                                const insertAt = {{__카멜케이스_파라미터명__}}Fields.findIndex((f) => Number(f.customId) > newIndex);
                                                                const targetInsertIndex = insertAt !== -1 ? insertAt : {{__카멜케이스_파라미터명__}}Fields.length;
                                        
                                                                {{__카멜케이스_파라미터명__}}Insert(targetInsertIndex, { customId: newIndex, key: '', value: '' });
                                                                {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                                set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                    const newArr = [...prev];
                                                                    newArr.splice(targetInsertIndex, 0, { customId: newIndex, key: '', value: '' });
                                                                    return newArr;
                                                                });
                                            
                                                                {{__카멜케이스_파라미터명__}}CountAppend({ key: '', value: '' });
                                                            }
                                            
                                                            setTimeout(() => {
                                                                if (activeElement) {
                                                                    activeElement.focus();
                                                                }
                                                            }, 0);
                                                        }}
                                                        disabled={{{__카멜케이스_파라미터명__}}CountFields.length === {{__최대허용_엔티티_추가버튼__}}}
                                                        sx={{
                                                            width: 36,
                                                            height: 36,
                                                            padding: 0,
                                                            borderRadius: '8px',
                                                            minWidth: 0,
                                                            '&:hover': {
                                                                backgroundColor: 'rgba(0, 0, 0, 0.05)'
                                                            }
                                                        }}
                                                    >
                                                        <AddBoxIcon />
                                                    </IconButton>
                                                </Box>
                                            
                                                {
                                                    {{__카멜케이스_파라미터명__}}CountFields.map((field, index) => (
                                                        <Box key={field.id} display="flex" flexDirection="column" gap={1}>
                                            
                                                            <Box display="flex" alignItems="center">
                                                
                                                                {/* 의존 리소스 참조 파라미터 툴팁 교체 부분 */}

                                                                <Tooltip title="{{__툴팁__}}" slotProps={{ tooltip: { sx: { maxWidth: '700px', whiteSpace: 'normal' }}}}>
                                                                    <Box display="flex" alignItems="center" flexGrow={1} width="100%">
                                                                        <Box component="span" sx={{ fontWeight: '400', padding: '0px 10px', color: grey[500] }}>
                                                                            {{__스네이크케이스_파라미터명__}}[{index}]
                                                                        </Box>
                                                                        <InfoOutlinedIcon sx={{ fontSize: '16px', marginLeft: '10px', verticalAlign: 'middle' }} />
                                                                    </Box>
                                                                </Tooltip>
                                                
                                                                <IconButton
                                                                    color="error"
                                                                    onClick={() => {
                                                                        const activeElement = document.activeElement as HTMLElement | null;
                                                    
                                                                        if ({{__카멜케이스_파라미터명__}}CountFields.length >= 2) {
                                                                            const currentValues = getValues('{{__스네이크케이스_파라미터명__}}');
                                                                            const target{{__파스칼케이스_파라미터명__}}Indexes = {{__카멜케이스_파라미터명__}}Fields.map((f, i) => ({ ...f, i })).filter((f) => Number(f.customId) === index).map((f) => f.i);
                                                        
                                                                            let updatedValues = [...currentValues];
                                                                            for (let i = target{{__파스칼케이스_파라미터명__}}Indexes.length - 1; i >= 0; i--) { updatedValues.splice(target{{__파스칼케이스_파라미터명__}}Indexes[i], 1) }
                                                                            updatedValues = shiftKeys(index, updatedValues);
                                                        
                                                                            {{__카멜케이스_파라미터명__}}InputValuesRef.current = updatedValues;
                                                                            set{{__파스칼케이스_파라미터명__}}InputValues([...updatedValues]);
                                                                            for (let i = {{__카멜케이스_파라미터명__}}Fields.length - 1; i >= 0; i--) { {{__카멜케이스_파라미터명__}}Remove(i); }
                                                                            updatedValues.forEach((item) => { {{__카멜케이스_파라미터명__}}Append(item); });
                                                        
                                                                            {{__카멜케이스_파라미터명__}}CountRemove(index);
                                                                        }
                                                                        setTimeout(() => {
                                                                            if (activeElement) {
                                                                                activeElement.focus();
                                                                            }
                                                                        }, 0);
                                                                    }}
                                                                    disabled={{{__카멜케이스_파라미터명__}}CountFields.length === 1 || (index === 0 && {{__카멜케이스_파라미터명__}}CountFields.length >= 2)}
                                                                    sx={{
                                                                        marginLeft: 'auto',
                                                                        whiteSpace: 'nowrap',
                                                                        height: 'fit-content'
                                                                    }}
                                                                    >
                                                                        <DeleteIcon />
                                                                </IconButton>
                                                            </Box>
                                                            
                                                            {
                                                                {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).map((innerField, innerIndex) => (
                                                                    <Box key={innerField.id} display="flex" alignItems="flex-start" gap={2}>
                                                                        <ControlledTextField
                                                                            name={`{{__스네이크케이스_파라미터명__}}.${innerField.originalIndex}.key`}
                                                                            // label={'required'}
                                                                            label={'optional'}
                                                                            control={control}
                                                                            onKeyDown={(e) => {
                                                                                if (e.key === 'Enter' || e.key === 'Escape') {
                                                                                    e.preventDefault();
                                                                                    (e.target as HTMLInputElement).blur();
                                                                                }
                                                                            }}
                                                                            helperText={innerIndex === {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length - 1 ? `{{__메인설명__}} (Up to ${{{__최대허용_추가버튼__}} - {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length} can be added)` : undefined}
                                                                            idPrefix={formId.toString()}
                                                                            sx={{
                                                                                '& .MuiFormHelperText-root': {
                                                                                    marginTop: '10px',
                                                                                    fontSize: '0.65rem'
                                                                                }
                                                                            }}
                                                                        />
                                                                        <Button
                                                                            variant="outlined"
                                                                            color="error"
                                                                            onClick={() => {
                                                                                const activeElement = document.activeElement as HTMLElement | null;
                                                                
                                                                                const filteredWithOriginalIdx = {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                                                const target = filteredWithOriginalIdx[innerIndex];
                                                                    
                                                                                if (target && filteredWithOriginalIdx.length >= 2) {
                                                                                    {{__카멜케이스_파라미터명__}}Remove(target.originalIndex);
                                                                                    {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(target.originalIndex, 1);
                                                                                    set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                                        const newArr = [...prev];
                                                                                        newArr.splice(target.originalIndex, 1);
                                                                                        return newArr;
                                                                                    });
                                                                                }
                                                                                setTimeout(() => {
                                                                                    if (activeElement) {
                                                                                        activeElement.focus();
                                                                                    }
                                                                                }, 0);
                                                                            }}
                                                                            disabled={{{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length === 1 || (innerIndex === 0 && {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).length >= 2)}
                                                                            sx={{
                                                                                marginTop: '10px',
                                                                                whiteSpace: 'nowrap',
                                                                                height: 'fit-content',
                                                                                textTransform: 'none'
                                                                            }}
                                                                            >
                                                                                Remove
                                                                        </Button>
                                                                    </Box>
                                                                ))
                                                            }
                                                            
                                                            <Button
                                                                onClick={() => {
                                                                    const activeElement = document.activeElement as HTMLElement | null;
                                                            
                                                                    const filteredWithOriginalIdx = {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex);
                                                            
                                                                    if (filteredWithOriginalIdx.length < {{__최대허용_추가버튼__}}) {
                                                                        const targetOriginalIdx = filteredWithOriginalIdx.length > 0 ?
                                                                            filteredWithOriginalIdx[filteredWithOriginalIdx.length - 1].originalIndex + 1
                                                                            :
                                                                            {{__카멜케이스_파라미터명__}}Fields.findIndex((f) => Number(f.customId) > index) !== -1 ?
                                                                                {{__카멜케이스_파라미터명__}}Fields.findIndex((field) => Number(field.customId) > index)
                                                                                :
                                                                                {{__카멜케이스_파라미터명__}}Fields.length;
                                                                    
                                                                        {{__카멜케이스_파라미터명__}}Insert(targetOriginalIdx, { customId: index, key: '', value: '' });
                                                                        
                                                                        {{__카멜케이스_파라미터명__}}InputValuesRef.current.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                                
                                                                        set{{__파스칼케이스_파라미터명__}}InputValues((prev) => {
                                                                            const newArr = [...prev];
                                                                            newArr.splice(targetOriginalIdx, 0, { customId: index, key: '', value: '' });
                                                                            return newArr;
                                                                        });
                                                                    }
                                                                    setTimeout(() => {
                                                                        if (activeElement) {
                                                                            activeElement.focus();
                                                                        }
                                                                    }, 0);
                                                                }}
                                                                disabled={{{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx.filter((f) => Number(f.customId) === index).sort((a, b) => a.originalIndex - b.originalIndex).length === {{__최대허용_추가버튼__}}}
                                                                sx={{ backgroundColor: '#f0f7ff', '&:hover': { backgroundColor: '#ebf3ff' }, textTransform: 'none', marginBottom: index === {{__카멜케이스_파라미터명__}}CountFields.length - 1 ? '20px' : '0px' }}
                                                            >
                                                                Add
                                                            </Button>
                                                        </Box>
                                                    ))
                                                }
                                            </>
                                        )
                                        :
                                        <><Box></Box></>
                                    }

                                » (필드 배열 관리)

                                    (주석)

                                        /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                                        /** form-end-usefieldarray */

                                        ✨ tags 파라미터를 사용하는지 확인한다.

                                    (필드 배열 코드) [🔗 6.4]

                                        const { 
                                            fields: {{__카멜케이스_파라미터명__}}CountFields,
                                            append: {{__카멜케이스_파라미터명__}}CountAppend,
                                            remove: {{__카멜케이스_파라미터명__}}CountRemove
                                        } = useFieldArray({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}_count'
                                        });
                                            
                                        const {
                                            fields: {{__카멜케이스_파라미터명__}}Fields,
                                            append: {{__카멜케이스_파라미터명__}}Append,
                                            insert: {{__카멜케이스_파라미터명__}}Insert,
                                            remove: {{__카멜케이스_파라미터명__}}Remove
                                        } = useFieldArray<{
                                            {{__스네이크케이스_파라미터명__}}: {
                                                customId?: number;
                                                key: string;
                                                value: string;
                                                id?: string; // useFieldArray 에서 자동으로 관리하는 키.
                                            }[];
                                        }, '{{__스네이크케이스_파라미터명__}}'>
                                        ({
                                            control,
                                            name: '{{__스네이크케이스_파라미터명__}}'
                                        });
                                                                
                                        const {{__카멜케이스_파라미터명__}}FieldsWithOriginalIdx = {{__카멜케이스_파라미터명__}}Fields.map((field, originalIndex) => ({ ...field, originalIndex }));
                                        const {{__카멜케이스_파라미터명__}}InputValuesRef        = React.useRef<{ customId: number; key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ customId: 0, key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}InputValues, set{{__파스칼케이스_파라미터명__}}InputValues] = React.useState<{ customId: number; key: string; value: string }[]>(defaultFormValues.{{__스네이크케이스_파라미터명__}} || [{ customId: 0, key: '', value: '' }]);
                                        const [{{__카멜케이스_파라미터명__}}SwitchValues, set{{__파스칼케이스_파라미터명__}}SwitchValues] = React.useState<boolean>(defaultFormValues?.{{__스네이크케이스_파라미터명__}}_for_trigger || false);

                                        // const {{__카멜케이스_파라미터명__}}ConditionalFields = (formData: any) => {
                                        //     return {{__카멜케이스_파라미터명__}}SwitchValues ? 
                                        //         [
                                        //             ...formData.{{__스네이크케이스_파라미터명__}}.map((item: any, index: number) => item.key === '' ? index : -1).filter((index: number) => index !== -1).map((index: number) => ({
                                        //                 field: '', name: `{{__스네이크케이스_파라미터명__}}.${index}.key`, type: 'manual', message: 'key is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen
                                        //             }))
                                        //         ]
                                        //         :
                                        //         []
                                        // }

                                    » (역직렬화)

                                        (주석)

                                            /** Transform into {...}[] format, validate whether the parameter for switchValues is empty, and assign an appropriate value to switchValues. */

                                        (역직렬화 코드)

                                            {{__스네이크케이스_파라미터명__}}_count: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'count'), // UI 랜더링 용으로 실제로는 없는 파라미터.
                                            {{__스네이크케이스_파라미터명__}}: parseKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'customIdArrayList'),
                                            {{__스네이크케이스_파라미터명__}}_for_trigger: safeArray(formData?.{{__스네이크케이스_파라미터명__}}).some((value: any) => isMeaningfulValue(value)),
                                                            
                                    » (직렬화)

                                        (주석)

                                            /** Transform useFieldArray data and conditionally export values (default or actual values) */

                                        (직렬화 코드)
                                                            
                                            {{__스네이크케이스_파라미터명__}}: isDuplicateMode || {{__카멜케이스_파라미터명__}}SwitchValues ?
                                                serializeKeyValueParams(formData?.{{__스네이크케이스_파라미터명__}}, 'customIdArrayList') : [],

                                    » (setError)

                                        (주석)

                                            /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                                        (검증 코드)

                                            // ...{{__카멜케이스_파라미터명__}}ConditionalFields(formData),

                                ✨ 마킹 값을 전체 치환한다.

                                🖥️ (동작 테스트)

                                    ✨ 엔티티 추가 버튼 제한 기능을 확인한다.
                                    ✨ 추가 버튼 제한 기능을 확인한다.
                                    ✨ 두 엔티티에 빈 데이터를 저장하여 개발자 도구에서 두 빈 리스트가 외부 리스트에 저장을 확인한다.
                                    ✨ 두 엔티티에 테스트 데이터를 저장하여 개발자 도구에서 유지하는지 확인한다. [🔗 6.4]
                                    ✨ 스위치를 false 로 저장하여 개발자 도구에서 빈 리스트를 확인한다.

                        (UI 폴리싱)
                        
                            ✨ 아코디언 최하단 입력 폼 스타일은 margin bottom 20px 로 지정한다.

                    ✝︎ (안내글 및 테라폼 독점 아이디)

                        (주석)

                            /** Document the arguments that cannot be retrieved in the guidance */

                        (안내글)

                            ✨ boto3 describe api 미지원 응답 필드를 안내한다.
                            ✨ note.rb 파일의 안내글 파라미터 목록을 활용한다.

                        (테라폼 독점 아이디)

                            ✨ 폼 태그 조건부 렌더링을 수정한다.

                        ✨ ECS Task Definition 을 {{__파스칼케이스_띄어쓰기_AWS제외__}} 로 치환한다.

            (다) 
                (1) AwsResourceDeletePage.tsx ⇢ 마킹 값 전체 치환

                    📁 src
                        ⤷ 📁 page
                            ⤷ 📄 AwsResourceDeletePage.tsx

                    (마킹 값 치환)

                        awsEc2ManagedPrefixList
                        ec2_managed_prefix_list
                        {{__식별자_라벨__}}
                        {{__식별자_스네이크케이스_파라미터명__}}

                    » (제거 리소스)

                        (주석)

                            /** 삭제 대상 리소스 목록 랜더링부 */

                        (JSX 엘리먼트)

                            tab === 'awsEc2ManagedPrefixList' && (
                                <>
                                    <td>{String(filteredResourceItems.findIndex(i => i.ec2_managed_prefix_list_id === item.ec2_managed_prefix_list_id) + 1).padStart(3, '0')}</td>
                                    <td>{item.tags?.Name || ''}</td>
                                    <td>{{__식별자_라벨__}}: {item.{{__식별자_스네이크케이스_파라미터명__}} || ''}</td>
                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                </>
                            )

                    » (제거 예정 리소스)

                        (주석)
                                    
                            /** 삭제 예정 리소스 목록 랜더링부 */
                                    
                        (JSX 엘리먼트)

                            tab === 'awsEc2ManagedPrefixList' && (
                                <>
                                    <td>{item.tags?.Name || ''}</td>
                                    <td>{{__식별자_라벨__}}: {item.{{__식별자_스네이크케이스_파라미터명__}} || ''}</td>
                                    {/* <td>family: {item.family || ''}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;revision: {item.task_arn.split(":").pop() || ''}</td> */}
                                </>
                            )

                    » (객체 리터럴 매핑)

                        (주석)

                            /** Declaration using module_id based on the selected tab */

                        (매핑 코드)
                                    
                            awsEc2ManagedPrefixList: 'ec2_managed_prefix_list_id'

            (라)
                (1) AwsDraftVersionPage.tsx ⇢ 마킹 값 전체 치환

                    📁 src
                        ⤷ 📁 page
                            ⤷ 📄 AwsDraftVersionPage.tsx

                    (마킹 값 치환)

                        awsEc2ManagedPrefixList
                        ec2_managed_prefix_list
                        {{__제외대상_스네이크케이스_파라미터명__}}

                    » (조건부 ID 렌더링)

                        (주석)

                            /** The section where the ID parameter changes depending on the selected tab */

                        (조건부 코드)

                            tab === 'awsEc2ManagedPrefixList' ? item.ec2_managed_prefix_list_id
                                    
                    » (페이로드 제외)

                        (주석)
                                    
                            /** Parameters that do not need to be exposed to the user */

                        (조건부 코드)

                            tab === 'awsEc2ManagedPrefixList' ? [
                                '{{__제외대상_스네이크케이스_파라미터명__}}',
                            ]

    4.4 전체 기능 테스트.

        ✝︎ 사전 준비 작업

            ✨ 백엔드 workspace 폴더 정리 코드를 주석 처리한다. [🔗 6.5]

        ✝︎ 테스트 순서

            (가). 필수 값 검증.
            (나). 전체 기능 점검.
            (다). 전체 엔티티 배포.
            (라). 컬럼 복사 점검.

        ✝︎ 노하우
            (가) 
                (1) 필수 값 검증.

                    ✨ 초기 슬라이드 상태에서 저장하여 배포한다.
                    ✨ 엔티티를 정리한다.
                
                    (레코드 저장 이름)

                        create-ready-1

                    » (타입 별 검증 코드)

                        ✝︎ (string select multi-select)

                            (마킹 값 치환)

                                {{__스네이크케이스_파라미터명__}}
                                {{__파스칼케이스_아코디언명__}}

                            (주석)

                                /** Validation Checklist for Required Fields Using Falsy Value Checks */

                            (검증 코드)

                                { field: formData.{{__스네이크케이스_파라미터명__}}, name: '{{__스네이크케이스_파라미터명__}}', type: 'manual', message: 'value is required.', accoSetter: set{{__파스칼케이스_아코디언명__}}AccoIsOpen },

                            (라벨 코드)

                                ✨ ControlledTextField 에서 label = 'required' 로 지정한다. ⇢ (='파라미터명' 검색)

                        ✝︎ (string) ⇢ 한 파라미터 필수 지정

                            (마킹 값 치환)

                                {{__카멜케이스_파라미터명_가__}}
                                {{__스네이크케이스_파라미터명_가__}}
                                {{__아코디언명_가__}}
                                {{__파스칼케이스_파라미터명_나__}}
                                {{__스네이크케이스_파라미터명_나__}}
                                {{__아코디언명_나__}}
                                {{__파스칼케이스_파라미터명_다__}}
                                {{__스네이크케이스_파라미터명_다__}}
                                {{__아코디언명_다__}}

                            (주석)

                                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Logic) */

                            (검증 코드)

                                const {{__카멜케이스_파라미터명_가__}}{{__파스칼케이스_파라미터명_나__}}{{__파스칼케이스_파라미터명_다__}}ConditionalFields = (formData: any) => {

                                    if (formData.{{__스네이크케이스_파라미터명_가__}}.trim() === '' && formData.{{__스네이크케이스_파라미터명_나__}}.trim() === '' && formData.{{__스네이크케이스_파라미터명_다__}}.trim() === '') {
                                        return [
                                            { field: '', name: '{{__스네이크케이스_파라미터명_가__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_가__}}AccoIsOpen },
                                            { field: '', name: '{{__스네이크케이스_파라미터명_나__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_나__}}AccoIsOpen },
                                            { field: '', name: '{{__스네이크케이스_파라미터명_다__}}', type: 'manual', message: 'One of {{__스네이크케이스_파라미터명_가__}}, {{__스네이크케이스_파라미터명_나__}}, or {{__스네이크케이스_파라미터명_다__}} must be specified.', accoSetter: set{{__아코디언명_다__}}AccoIsOpen }
                                        ]
                                    }
                                    return [];
                                }

                            (스프레드 연산자 주석)

                                /** Declaration of conditional validation fields for interdependent parameters: ConditionalFields (Configuration) */

                            (스프레드 연산자 코드)

                                ...{{__카멜케이스_파라미터명_가__}}{{__파스칼케이스_파라미터명_나__}}{{__파스칼케이스_파라미터명_다__}}ConditionalFields(formData),

                            ✨ 마킹 값을 전체 치환한다.

                        ✝︎ (string[])

                            (주석)

                                /** Declaration section - useFieldArray, LastIndex, useRef, useState, SwitchValues, ConditionalFields */

                                /** form-end-usefieldarray */

                                ✨ SwitchValues 삼항 연산자를 제거한다.

                            (주석)

                                /** Validation Checklist for Conditionally Required Fields Using Falsy Checks */

                                ✨ ConditionalFields 주석을 해제한다.

            (나)
                (1) 전체 기능 점검.

                    » (베이스라인 데이터 수집)

                        📁 terraform_module
                            ⤷ 📁 module_name

                        (커맨드)

                            tofu plan -out plan.bin
                            tofu show -json plan.bin > baseline.json

                    » (엔티티 검증)

                        ✝︎ (엔티티 배포)

                            📁 terraform_module
                                ⤷ 📁 module_name
                                    ⤷ 📄 config.yaml

                            (레코드 이름)

                                aws-deploy-001

                            (정규화 커맨드)

                                yq '.context | map_values([.[0]])' config.yaml
                                yq '.context | map_values([.[1]])' config.yaml
                                yq '.context | map_values([.[2]])' config.yaml
                                yq '.context | map_values([.[3]])' config.yaml

                            ✨ config.yaml 에 정의한 엔티티를 플랫폼에서 배포한다.

                        ✝︎ (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > entity.json

                        ✝︎ (엔티티 정리) ⇢ describe 검증 이후 정리 ⭐

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                        ✝︎ (Json 페이로드 검증)

                            ✨ Json 페이로드에서 매핑 검증한다.

                    » (reconfigure 검증)

                        (원본 레코드)

                            aws-deploy-001

                        (레코드 이름)

                            aws-deploy-001-reconfigure

                        ✨ reconfigure 로 레코드를 저장하여 배포한다.
                        ✨ Json 페이로드의 엔티티 아이디 create-only-* 를 확인한다.

                        ✝︎ (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > reconfigure.json

                        ✝︎ (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                    » (describe api 점검) ⇢ nochanges 검증 시 다음 모듈로

                        (레코드 이름)

                            aws-deploy-001-describe

                        ✨ aws-deploy-001 레코드 배포를 진행한다.
                        ✨ 플랫폼에서 배포를 진행한다.

                        ✝︎ (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > describe.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                        (안내글) ⇢ (안내글 렌더링 확인)

                            ✨ 차이가 발생한 파라미터를 지정한다.

                    » (슬라이드 복제 점검)

                        (원본 레코드)

                            aws-deploy-001

                        ✨ reconfigure 를 진행하여 슬라이드를 복제하고 기존 슬라이드는 제거한다.

                        (레코드 이름)

                            aws-deploy-001-duplicate

                        ✨ 플랫폼에서 배포를 진행한다.

                        ✝︎ (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > duplicate.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                (2) 교차 리전 검증. 

                    (원본 레코드)

                        aws-deploy-001

                    (레코드 이름)
                        
                        aws-deploy-002-cross-region

                    (교차 리전)

                        도쿄 리전 (ap-northeast-1)

                    ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                    » (리소스 종속 값)

                        ✝︎ (region)

                            ap-

                        ✝︎ (vpc)

                            vpc-01a0ac1060f77ff13

                        ✝︎ (subnet)

                            subnet-09c2b667b498eda40,subnet-01bab825948565b96

                        ✝︎ (security group)

                            sg-03b1cbd5247e076b7,sg-00f2416bac64105b2

                        ✝︎ (ami)

                            ami-09cd9fdbf26acc6b4

                    ✨ 플랫폼에서 배포를 진행한다.

                    » (엔티티 비교 데이터 수집)

                        📁 workspace
                            ⤷ 📁 user_name
                                ⤷ 📁 최신배포시간
                                    ⤷ 📁 tofu_module
                                        ⤷ 📁 module_name

                        (커맨드)

                            tofu show -json terraform.tfstate > cross-region.json

                    (엔티티 정리)

                        ✨ 플랫폼에서 엔티티를 정리한다.

                    ✝︎ (비교 검증)

                        (비교 도구)

                            https://magickit.net/

                        ✨ "values": 로 엔티티를 찾는다.
                        ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                (3) 교차 어카운트 검증.

                    (어카운트)

                        535021407781 (opentofu)
                
                    » (시드니)

                        (원본 레코드)

                            aws-deploy-001

                        (레코드 이름)

                            aws-deploy-001-cross-account-sydney

                        ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                        » (어카운트 리전 종속 값)

                            ✝︎ (account)

                                535021407781 ⇢ 977099011692

                            ✝︎ (region)

                                ap-

                            (vpc)

                                vpc-088e54fa0cffe5bba

                            (subnet)

                                subnet-048be3cb767e012b9,subnet-01874dac869cf5312

                            (security group)

                                sg-03f302b0ea3f1b42b,sg-0af91e7d7d36d9e50

                            (ami)

                                ami-0b3c832b6b7289e44

                            ✨ MODULE.md 파일의 테스트 케이스를 확인한다.

                        ✨ 플랫폼에서 배포를 진행한다.

                        » (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > cross-account-sydney.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

                    » (도쿄)

                        (원본 레코드)
                
                            aws-deploy-001

                        (레코드 이름)

                            aws-deploy-001-cross-account-tokyo

                        ✨ Expand ALL 로 아코디언을 열고 리전 종속 값 프리픽스를 검색하여 치환한다.

                        » (어카운트 리전 종속 값)

                            ✝︎ (account)

                                535021407781 ⇢ 977099011692

                            ✝︎ (region)

                                ap-

                            ✝︎ (vpc)

                                vpc-0383ca277f7a3cb1e

                            ✝︎ (subnet)

                                subnet-05640414a3e44b817,subnet-010d433ae735a57d7

                            ✝︎ (security group)

                                sg-0a26fe9d271d7f056,sg-037072fc0427da5d9

                            ✝︎ (ami)

                                ami-09cd9fdbf26acc6b4
        
                            ✨ MODULE.md 파일의 테스트 케이스를 확인한다.

                        ✨ 플랫폼에서 배포를 진행한다.

                        » (엔티티 비교 데이터 수집)

                            📁 workspace
                                ⤷ 📁 user_name
                                    ⤷ 📁 최신배포시간
                                        ⤷ 📁 tofu_module
                                            ⤷ 📁 module_name

                            (커맨드)

                                tofu show -json terraform.tfstate > cross-account-tokyo.json

                        (엔티티 정리)

                            ✨ 플랫폼에서 엔티티를 정리한다.

                        ✝︎ (비교 검증)

                            (비교 도구)

                                https://magickit.net/

                            ✨ "values": 로 엔티티를 찾는다.
                            ✨ baseline 데이터를 기준으로 비교하면 속도가 개선한다.

            (라)
                (1) 컬럼 복사 점검.

                    ✨ 테이블로 describe api 진행하여 컬럼을 복사하고 구글 스프레드시트에서 확인한다.



    4.5 프로젝트 정리.

        ✝︎ 원상복구
            (가). 백엔드 workspace 폴더 정리 코드 주석 해제. [🔗 6.5]
            (나). 백엔드 소스 코드 빌드.
        








=end
