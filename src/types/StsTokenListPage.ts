export interface Token {
    accessKey: string;
    secretKey: string;
    sessionToken: string;
    createdAt: string;
    expiresAt: string;
}

export interface Props {
    tokens: Token[];
    onDelete: (accessKey: string) => void;
}
