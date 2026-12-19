import {FieldValues, FormState, ResetFieldConfig, useForm, UseFormHandleSubmit, UseFormReset} from "react-hook-form"
import {ReactNode, useEffect, useState} from "react";
import {SignInProps} from "@/ui/auth/authCreateAccount/AuthCreateAccount";
import {ApiError, doRequest, RequestParams} from "@/shared/api/api";
import Popup from "@/shared/ui/design-system/popups/Popup";

interface FormProps {
    children: ReactNode
    handleSubmit: UseFormHandleSubmit<FieldValues>
    reset: UseFormReset<FieldValues>
    formState: FormState<FieldValues>
    requestParams: RequestParams
    popupProps?: {
        popupSpeed: number;
        setPopupSpeed: React.Dispatch<React.SetStateAction<number>>;
        isPopupActive: boolean;
        setIsPopupActive: React.Dispatch<React.SetStateAction<boolean>>;
    }
}



export default function Form({
                                 children,
                                 handleSubmit,
                                 reset,
                                 formState,
                                 requestParams,
                                 popupProps,
                             }: FormProps) {

    const [respState, setRespState] = useState('')
    console.log(respState)


    const onSubmit = async (data: FieldValues) => {
        const resp: ApiError =  await doRequest({...requestParams, body: data })
        if (resp !== undefined && resp.reason !== undefined) {
            console.log('мы в форме')
            setRespState(resp.reason)
        }

    }

    useEffect(() => {
        if (formState.isSubmitSuccessful) {
            popupProps?.setIsPopupActive(true)
            popupProps?.setPopupSpeed(100)
            reset()
        }

    }, [formState.isSubmitSuccessful, reset])

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {children}
            { popupProps?.isPopupActive &&
                <Popup popupProps={popupProps}>
                    {respState}
                </Popup>}

        </form>
    )
}