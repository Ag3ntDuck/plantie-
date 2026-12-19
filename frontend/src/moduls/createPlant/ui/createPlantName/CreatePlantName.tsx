import styles from './CreatePlantName.module.css'
import Input from "@/shared/ui/design-system/inputs/input";
import {PlantGenderData} from "@/mock/catalog";
import {useEffect} from "react";
interface CreatePlantNameProps {
    activePlant: PlantGenderData
    changeFormHandler: (plant: PlantGenderData) => void
}


function CreatePlantName({activePlant, changeFormHandler}: CreatePlantNameProps) {
    //нам нужно получить растение которое щас выбрано тобишь activeplant
    // и нужно достать оттуда name latin name
    //
    //
    //
    const setDescription = (text: string) =>
        changeFormHandler({
            ...activePlant,
            name: text
        })

    useEffect(() => {
        console.log(activePlant.name)
    }, []);

    console.log('CreatePlantName rendered')

    return (
        <div className={styles.plantNameWrapper}>
            <Input placeholder={'Название растения'}
                   inputClass={styles.plantName}
                   value={activePlant.name}
                   onChange={(event) => setDescription(event.currentTarget.value)}
            />
        </div>
    )
}

export default CreatePlantName