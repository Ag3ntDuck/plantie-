import './input.css'
import type {ChangeEvent, ChangeEventHandler, HTMLInputTypeAttribute, InputHTMLAttributes, ReactElement} from "react";
import {FieldError, FieldErrorsImpl, Merge} from "react-hook-form";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    children?: ReactElement,
    inputClass?: string,
    error?: string,
}

function Input({
                   children,
                   inputClass,
                   error,
                   ...props

}: InputProps)
{
    return (
        <div className={`inputWrapper ${inputClass}`}>
            {children && <div>{children}</div>}
            <input className={'input'} {...props}/>
            {error && (
                <p className="inputError">
                    {error}
                </p>
            )}
        </div>
    )
}
export default Input