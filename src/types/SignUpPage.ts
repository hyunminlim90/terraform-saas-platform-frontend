export interface Field {
    id: string;
    minLength: number;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    setValidationResult: (value: boolean) => void;
    setIsDisabledButton?: (value: boolean) => void;
    setErrorMessage?: (message: string) => void;
}