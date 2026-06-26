import { ComponentProps } from "react";

export interface SelectProps extends Omit<ComponentProps<"div">, "onSelect"> {
    label: string;
    options: Options[];
    onSelect?: (option: Options) => void;
}

export interface Options {
    id: number;
    option: string;
}
