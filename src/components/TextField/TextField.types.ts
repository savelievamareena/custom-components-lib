import { ComponentProps, ReactNode } from "react";

export interface TextFieldProps extends Omit<ComponentProps<"input">, "value"> {
    value?: string;
    icon?: ReactNode;
    error?: boolean;
    label: string;
    variant?: "outlined" | "filled" | "standard";
}
