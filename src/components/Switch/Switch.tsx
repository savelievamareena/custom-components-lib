import React, { useState } from "react";
import classNames from "classnames";
import { SwitchProps } from "./Switch.types";
import styles from "./Switch.module.scss";

const Switch = ({ checked, onChange, ...props }: SwitchProps) => {
    const [isChecked, setIsChecked] = useState(checked ?? false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIsChecked(event.target.checked);
        onChange?.(event);
    };

    const toggleSwitch = () => {
        setIsChecked((prev) => !prev);
    };

    const classes = classNames(
        styles.switch,
        isChecked ? styles.on : "",
        props.disabled ? styles.disabled : "",
    );

    return (
        <>
            <input
                {...props}
                type='checkbox'
                checked={isChecked}
                className={styles.toggle_input}
                onChange={handleChange}
            />
            <div className={classes} onClick={props.disabled ? undefined : toggleSwitch}>
                <div className={styles.toggle}></div>
            </div>
        </>
    );
};

export default Switch;
