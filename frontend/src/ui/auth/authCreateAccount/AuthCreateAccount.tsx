'use client'
import styles from './AuthCreateAccount.module.css'
import Svg from "../../../shared/ui/design-system/svg/svg";
import Input from "../../../shared/ui/design-system/inputs/input";
import image from '../../../shared/assets/img/pictures/aboutPlant.png'
import Link from "next/link";
import Form from "@/shared/ui/design-system/forms/Form";
import { useForm} from "react-hook-form";
import {useState} from "react";

export interface SignInProps {
    name: string
    surname: string
    email: string
    password: string
}


function CreateAccount() {
    const {register, handleSubmit, reset, formState,  formState: {errors}} = useForm({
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
                <h1 className={styles.authHeader}>Create account</h1>
                <div className={styles.authLogin}>
                    <p>Already a member? </p>
                    <Link href={'login'} className={styles.navigationLogin}>
                        <Svg variants={'login'}/>
                        <p>Login</p>
                    </Link>

                </div>
                <div className={styles.authInputs}>
                    <Form handleSubmit={handleSubmit} reset={reset} formState={formState}  requestParams={{method: 'POST', path: '/auth/register' }} popupProps={popupProps}>
                        <div className={styles.authInputsLogin}>
                            <Input inputClass={styles.authLoginInput} placeholder={'Name'}  error={errors.name?.message?.toString()}
                                   {...register("name", {
                                       required: "Заполните поле",
                                       maxLength: {
                                           value: 20,
                                           message: 'Превышено максимальное колчиество символов'
                                       },
                                       minLength: {
                                           value: 6,
                                           message: 'Не меньше 6 символов'
                                       }
                                   })}
                            />
                            <Input inputClass={styles.authLoginInput} placeholder={'Surname'}  error={errors.surname?.message?.toString()}
                                   {...register("surname", {
                                       required: "Заполните поле",
                                       maxLength: {
                                           value: 20,
                                           message: 'Превышено максимльное колчиество символов'
                                       },
                                   })}
                            />
                        </div>

                        <Input inputClass={styles.authLoginInput}  placeholder={'Email'}  error={errors.email?.message?.toString()}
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
                        <Input inputClass={styles.authLoginInput}  placeholder={'Password'}  error={errors.password?.message?.toString()}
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
                        <Input type="submit"/>
                    </Form>
                </div>

            </div>

            <div className={styles.authPicture}>
                <img src={image.src}/>
            </div>
        </div>
    )
}

export default CreateAccount





