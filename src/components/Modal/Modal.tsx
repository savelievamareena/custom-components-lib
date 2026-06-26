import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import classNames from "classnames";
import { type ModalProps } from "./Modal.types";
import styles from "./Modal.module.scss";

const Modal = ({ open, onClose, ...props }: ModalProps) => {
    const [isOpened, setIsOpened] = useState(open);
    const classes = classNames(styles.modal_wrapper, isOpened ? styles.opened : styles.closed);

    function handleOutsideClick() {
        setIsOpened(false);
        onClose();
    }

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (isOpened && event.key === "Escape") {
                setIsOpened(false);
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpened, onClose]);

    useEffect(() => {
        setIsOpened(open);
    }, [open]);

    const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();

    return createPortal(
        <div className={classes} onClick={handleOutsideClick}>
            <div
                className={styles.modal}
                role='dialog'
                aria-modal='true'
                onClick={stopPropagation}
                {...props}
            >
                {props.children}
            </div>
        </div>,
        document.body,
    );
};

export default Modal;
