import image from '../../../../shared/assets/img/pictures/plantPlaceholder.png'
import styles from './CreatePlantImage.module.css'
import {PlantGenderData} from "@/mock/catalog";
import imageAbout from "@/shared/assets/img/pictures/aboutPlant.png";
import React, {useState} from "react";
import {useDropzone} from "react-dropzone";

interface CreatePlantImageProps {
    activePlant: PlantGenderData
    changeFormHandler: (plant: PlantGenderData) => void
}


function CreatePlantImage({activePlant, changeFormHandler}: CreatePlantImageProps) {
    const [placeholderText, setPlaceholderText] = useState('Перетащите сюда файлы или кликните чтобы добавить. Нельзя больше 5')
    const [test, setTest] = useState(false)


    const {acceptedFiles, getRootProps, getInputProps} = useDropzone({
        maxFiles: 1,
        disabled: test,
        accept: {"image/*": [".png", ".jpg", ".jpeg"]},
        onDrop: acceptedFiles => {
            changeFormHandler({
                ...activePlant,
                images: [...activePlant.images, ...acceptedFiles]
            })
            console.log(activePlant.images)
                if (activePlant.images.length === 4) {
                setPlaceholderText('Загружено максимальное количество.')
                setTest(true)
                return
            }
            console.log(activePlant.images)
        },

    });


    return (
        <div className={styles.dropperWrapper}>
            <div {...getRootProps({className: test ? `${styles.disabled}` : `${styles.drop}`})}>
                <input {...getInputProps()} />
                <p>{placeholderText}</p>

            </div>
           <div className={styles.preview}>
               {activePlant.images.map(pic => <img src={URL.createObjectURL(pic)}/>) }
           </div>

        </div>
    )
}

export default CreatePlantImage