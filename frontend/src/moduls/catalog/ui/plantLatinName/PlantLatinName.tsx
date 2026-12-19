import styles from './PlantLatinName.module.css'
import {PlantGenderData} from "@/mock/catalog";
interface PlantNameProps {
    activePlantByGenderFromCatalog: PlantGenderData
}


function PlantLatinName({activePlantByGenderFromCatalog}: PlantNameProps) {
    //нам нужно получать растение из дб на которое кликнуто
    return (
        <p className={styles.plantNameWrapper}>
            {activePlantByGenderFromCatalog.latinName}
        </p>
    )
}

export default PlantLatinName