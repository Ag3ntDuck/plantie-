'use client'
import Input from "@/shared/ui/design-system/inputs/input";
import Button from "@/shared/ui/design-system/buttons/Button";
import styles from './ResetPassword.module.css'

import React, {useState} from "react";
import image from "@/shared/assets/img/pictures/aboutPlant.png";

export default function ResetPassword() {
    const [match, setMatch] = useState(true)
    const onSubmit = (event: React.SubmitEvent) => {
        event.preventDefault()
        const form = event.target
        const formData = new FormData(form)
        setMatch(formData.get('pass') === formData.get('passRepeat'))
    }

    return (
        <div className={styles.formWrapper}>
            <form onSubmit={onSubmit} className={styles.authContent}>
                <h1 className={styles.header}>Reset password</h1>
                <Input placeholder={'new password'} type={"password"} name={'pass'} className={styles.input}></Input>
                <Input placeholder={'repeat password'} type={"password"} name={'passRepeat'}  className={styles.input}></Input>
                {match ? <p>Пароль успешно сменен</p> : <p>Пароли не совпадают</p> }
                <Button buttonType={'primary'} type={"submit"} buttonClass={ styles.input} >Подтвердить</Button>
            </form>
            <div className={styles.authPicture}>
                <img src={image.src}/>
            </div>
        </div>

    )
}