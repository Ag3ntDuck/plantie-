import {Dispatch, ReactNode, SetStateAction, useEffect, useRef, useState} from "react";
import styles from './Popup.module.css'


interface PopupProps {
    children: ReactNode
    popupProps: {
        popupSpeed: number;
        setPopupSpeed: React.Dispatch<React.SetStateAction<number>>;
        isPopupActive: boolean;
        setIsPopupActive: React.Dispatch<React.SetStateAction<boolean>>;
    }
}


export default function Popup({children, popupProps}:PopupProps) {

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)



    const test = () => {
        popupProps.setPopupSpeed(prev => {
            if (prev <= 1) {
                clearInterval(intervalRef.current!)
                popupProps.setIsPopupActive(false)
                return 0

            }

            return prev - 1
        })
    }


    useEffect(() => {
        if (intervalRef.current) return
        if ( popupProps.isPopupActive) {
            intervalRef.current = setInterval(test, 30)
        }

    }, [popupProps.isPopupActive]);

    return (

        <div className={styles.PopupWrapper}>
            <div className={styles.PopupWrapperChild}>
                {children}
                <progress value={popupProps.popupSpeed} max={100} className={styles.PopupWrapperProgress} />
            </div>
        </div>
    )
}