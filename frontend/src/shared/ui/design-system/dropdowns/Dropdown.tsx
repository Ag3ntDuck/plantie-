
import styles from './dropdown.module.css'
import React from "react";
import {Tags} from "@/mock/catalog";

interface DropdownProps {
    isMultiple: boolean
    content: Tags[]
    firstElementValue: string[]
    setFirstElementValue: (value: string[]) => void
    placeholder: string
}

export default function Dropdown({
                                     isMultiple,
                                     content,
                                     firstElementValue,
                                     setFirstElementValue,
                                     placeholder
                                 }: DropdownProps) {

    const getArray = content.map(tag => tag.description)

    const getValue = (event: React.MouseEvent<HTMLParagraphElement>) => {
        const getAttr = event.currentTarget.getAttribute('data-value')

        if (!getAttr) return

        if (isMultiple && !firstElementValue.includes(getAttr)) {
            setFirstElementValue([...firstElementValue, getAttr])
        } else if (!isMultiple && !firstElementValue.includes(getAttr)) {
            setFirstElementValue([getAttr])
            console.log([getAttr])
        }
    }

    const deleteFromChosen = (event: React.MouseEvent<HTMLSpanElement>) => {

        const elToDelete = event.currentTarget.getAttribute('data-value')
        if (!elToDelete) return
        const updatedValues = firstElementValue.filter(el => el !== elToDelete)
        setFirstElementValue(updatedValues)

    }

    return (
        <div className={styles.dropdownWrapper}>


            <div className={styles.test}>
                <p>{firstElementValue.length === 0 && placeholder}</p>
                {firstElementValue.map(el => (
                    <span
                        className={styles.dropdownTag}
                        key={el}
                        data-value={el}
                        onClick={deleteFromChosen}
                    >
                        {el + ' '}
                    </span>
                ))}
            </div>

            <div className={styles.dropdownContent}>
                {getArray.map(el => (
                    <p
                        key={el}
                        onClick={getValue}
                        data-value={el}
                    >
                        {el}
                    </p>
                ))}
            </div>
        </div>
    )
}
