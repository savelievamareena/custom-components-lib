import React, { useState, useId } from "react";
import { type CheckboxProps } from "./Checkbox.types";
import styles from "./Checkbox.module.scss";

const Checkbox = ({ label, checked = false, onChange, ...props }: CheckboxProps) => {
    const id = useId();
    const [isChecked, setIsChecked] = useState(checked);

    function handleClick() {
        setIsChecked((prev) => !prev);
    }

    return (
        <div className={styles.checkbox_wrapper} onClick={props.disabled ? undefined : handleClick}>
            <input
                {...props}
                type='checkbox'
                checked={isChecked}
                id={id}
                onChange={(e) => onChange?.(e)}
            />
            <label className={props.disabled ? styles.disabled : ""} htmlFor={id}>
                {label}
            </label>
        </div>
    );
};

export default Checkbox;
