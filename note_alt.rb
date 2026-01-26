=begin





transit_gateway_id (string) ♻︎
vpc_id (string) ♻︎

✝︎ (select) 🏷️ form-select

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
            type='select'
            helperText="{{__메인설명__}}"
            idPrefix={formId.toString()}
            options={
                [
                    { id: '', name: 'None' },
                    ...(defaultValues?.{{__스네이크케이스_파라미터명__}} ? [{ id: defaultValues.{{__스네이크케이스_파라미터명__}}, name: 'init' }] : []),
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














subnet_ids (string[]) ♻︎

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








=end
