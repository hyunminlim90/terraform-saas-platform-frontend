import { Controller } from 'react-hook-form';
import { TextField, FormControl, FormHelperText } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import { SxProps, Theme } from '@mui/material/styles';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';

type Option = {
    id: string;
    name: string;
    label?: string;
};

export const ControlledTextField = ({
    name,
    control,
    label,
    helperText,
    type = 'text',
    multiline = false,
    rows,
    required = false,
    idPrefix,
    sx,
    rules,
    slotProps,
    htmlInputProps,
    shouldUnregister,
    onFocus,
    onWheel,
    onKeyDown,
    onChange,
    onBlur,
    onCompositionStart,
    onCompositionEnd,
    onMouseDown,
    children,
    SelectProps,
    options,
    defaultValue
}: {
    name: any;
    control: any;
    label?: React.ReactNode;
    helperText?: string;
    type?: string;
    multiline?: boolean;
    rows?: number;
    required?: boolean;
    idPrefix: string;
    sx?: SxProps<Theme>;
    slotProps?: {
        formHelperText?: any;
        htmlInput?: React.InputHTMLAttributes<HTMLInputElement>;
        select?: any;
    };
    htmlInputProps?: React.InputHTMLAttributes<HTMLInputElement>;
    rules?: any;
    shouldUnregister?: boolean;
    onFocus?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onWheel?: React.WheelEventHandler<HTMLDivElement>;
    onChange?: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onKeyDown?: React.KeyboardEventHandler<any>;
    onBlur?: React.FocusEventHandler<any>;
    onCompositionStart?: React.CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onCompositionEnd?: React.CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onMouseDown?: React.MouseEventHandler<HTMLDivElement>;
    children?: React.ReactNode;
    SelectProps?: any;
    options?: Option[];
    defaultValue?: any;
}) => {
    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue ?? (type === 'switch' ? false : type === 'multi-select' ? [] : '')}
            rules={rules}
            shouldUnregister={shouldUnregister}
            render={({ field, fieldState }) => {
                if (type === 'switch') {
                    return (
                        <FormControl
                            error={!!fieldState.error}
                            required={required}
                            sx={sx}
                            component="fieldset"
                        >
                            <FormControlLabel
                                control={
                                    <Switch
                                        {...field}
                                        checked={!!field.value}
                                        onChange={(e) => {
                                            field.onChange(e.target.checked);
                                            onChange?.(e);
                                        }}
                                        onBlur={(e) => {
                                            field.onBlur();
                                            onBlur?.(e);
                                        }}
                                        onKeyDown={onKeyDown}
                                    />
                                }
                                label={label}
                                sx={sx}
                            />
                            {(
                                fieldState.error?.message || helperText) && (
                                    <FormHelperText>
                                        {fieldState.error?.message || helperText}
                                    </FormHelperText>
                            )}
                        </FormControl>
                    );
                } else {
                    return (
                        <TextField
                            {...field}
                            select={type === 'select' || type === 'multi-select'}
                            onFocus={(e) => {
                                onFocus?.(e);
                            }}
                            onMouseDown={(e) => {
                                onMouseDown?.(e);
                            }}
                            error={!!fieldState.error}
                            onChange={(e) => {
                                field.onChange(e);
                                onChange?.(e);
                            }}
                            onBlur={(e) => {
                                field.onBlur();
                                onBlur?.(e);
                            }}
                            id={`${name}_${idPrefix}`}
                            label={label}
                            fullWidth
                            helperText={fieldState.error?.message || helperText}
                            type={type}
                            multiline={multiline}
                            rows={rows}
                            required={required}
                            sx={sx}
                            slotProps={{
                                ...slotProps,
                                select: {
                                    multiple: type === 'multi-select',
                                    displayEmpty: true,
                                    MenuProps: {
                                        PaperProps: {
                                            sx: {
                                                '& .MuiMenuItem-root': {
                                                    fontFamily: '"Verdana", sans-serif',
                                                    fontSize: '12px',
                                                    py: 1.5
                                                }
                                            }
                                        }
                                    },
                                    ...slotProps?.select
                                },
                                htmlInput: {
                                    ...slotProps?.htmlInput,
                                    ...htmlInputProps,
                                    onCompositionStart,
                                    onCompositionEnd
                                }
                            }}
                            onWheel={onWheel}
                            onKeyDown={onKeyDown}
                        >
                            {options?.map((option) => (
                                <MenuItem key={option.id} value={option.id}>
                                    {option.name === 'init' ? option.id : `${option.name}${option.id ? ` (${option.id})` : '' }` }
                                </MenuItem>
                            ))}
                            {children}
                        </TextField>
                    )
                }
            }}
        />
    );
};
