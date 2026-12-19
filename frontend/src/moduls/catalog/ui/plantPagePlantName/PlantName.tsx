import styles from './PlantName.module.css'
import {PlantGenderData} from "@/mock/catalog";
interface PlantNameProps {
    activePlantByGenderFromCatalog: PlantGenderData
}


function PlantName({activePlantByGenderFromCatalog}: PlantNameProps) {
    //нам нужно получать растение из дб на которое кликнуто
    return (
        <p className={styles.plantNameWrapper}>
            {activePlantByGenderFromCatalog.name}
        </p>
    )
}

export default PlantName