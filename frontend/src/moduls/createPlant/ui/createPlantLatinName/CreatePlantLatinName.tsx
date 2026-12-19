import styles from './CreatePlantLatinName.module.css'
import Input from "@/shared/ui/design-system/inputs/input";
import {PlantGenderData} from "@/mock/catalog";
interface CreatePlantNameProps {
    activePlant: PlantGenderData
    changeFormHandler: (plant: PlantGenderData) => void
}


function CreatePlantLatinName({activePlant, changeFormHandler}: CreatePlantNameProps) {

    const setDescription = (text: string) =>
        changeFormHandler({
            ...activePlant,
            latinName: text
        })

    return (
        <div className={styles.plantNameWrapper}>
            <Input placeholder={'Название растения'}
                   inputClass={styles.plantName}
                   value={activePlant.latinName}
                   onChange={(event) => setDescription(event.currentTarget.value)}
            />
        </div>
    )
}

export default CreatePlantLatinName