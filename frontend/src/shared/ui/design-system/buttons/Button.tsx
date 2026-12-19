
import './button.css'
import type {MouseEventHandler, ReactNode} from "react";
type buttonType =  'primary' | 'secondary' | 'withoutBg' | 'active'


function Button({children, buttonClass,  buttonType = 'primary', func, type}: {func?: MouseEventHandler<HTMLButtonElement> ,
    children?: ReactNode[] | ReactNode,
    buttonClass?: string,
    buttonType: buttonType,
    type?: "submit" | "reset" | "button"
}) {
    return (
        <button className={`${buttonClass} ${buttonType}`} onClick={func} type={type}>
            {children}
        </button>

    )
}

export default Button