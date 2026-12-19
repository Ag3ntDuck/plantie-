'use client'
import styles from './AuthLoginAccount.module.css'
import Svg from "../../../shared/ui/design-system/svg/svg";
import Button from "../../../shared/ui/design-system/buttons/Button";
import Input from "../../../shared/ui/design-system/inputs/input";
import image from '../../../shared/assets/img/pictures/aboutPlant.png'
import Link from "next/link";
import {SyntheticEvent, useState} from "react";
import Form from "@/shared/ui/design-system/forms/Form";
import {useForm} from "react-hook-form";
import Popup from "@/shared/ui/design-system/popups/Popup";

function LogInAccount() {
    const {register, handleSubmit, reset, formState, formState: {errors}} = useForm({
        mode: 'onSubmit',
        reValidateMode: 'onChange',

    })

    const [popupSpeed, setPopupSpeed] = useState<number>(100)
    const [isPopupActive, setIsPopupActive] = useState(false)

    const popupProps = {
        popupSpeed,
        setPopupSpeed,
        isPopupActive,
        setIsPopupActive
    }



    return (
        <div className={styles.authWrapper}>
            <div className={styles.authContent}>
                <h1 className={styles.authHeader}>Log in to your account</h1>
                <div className={styles.authLogin}>
                    <p>Not a member? </p>
                    <Link href={'/sign-in'} className={styles.navigationLogin}>
                        <Svg variants={'login'}/>
                        <p>Create account</p>
                    </Link>

                </div>
                <Link href={'/reset'}>
                    <p>Forgot password?</p>
                </Link>


                <div className={styles.authInputs}>
                    <Form handleSubmit={handleSubmit} reset={reset} formState={formState} popupProps={popupProps}
                          requestParams={{method: 'POST', path: '/auth/login'}}>
                        <div className={styles.authInputsForm}>
                            <Input inputClass={styles.test} placeholder={'Email'} error={errors.email?.message?.toString()}
                                   {...register("email", {
                                       required: "Заполните поле",
                                       maxLength: {
                                           value: 254,
                                           message: 'Не больше 254 символов'
                                       },
                                       minLength: {
                                           value: 6,
                                           message: 'Не меньше 6 символов'
                                       },
                                       pattern: {
                                           value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm,
                                           message: 'Укажите почту в формате name@mail.com'
                                       }
                                   })}
                            />
                            <Input inputClass={styles.test} placeholder={'Password'} error={errors.password?.message?.toString()}
                                   {...register("password", {
                                       required: "Заполните поле",
                                       maxLength: {
                                           value: 128,
                                           message: 'Превышено максимальное количество символов'
                                       },
                                       minLength: {
                                           value: 15,
                                           message: 'Не меньше 15 символов'
                                       },
                                       pattern: {
                                           value: /^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/,
                                           message: 'Пароль должен содержать минимум 1 заглавную и строчную буквы, а так же минимум 1 цифру'
                                       }
                                   })}
                            />
                            <Input type="submit"  />
                        </div>
                    </Form>
                </div>



            </div>


            <div className={styles.authPicture}>
                <img src={image.src}/>
            </div>
        </div>
    )
}

export default LogInAccount

