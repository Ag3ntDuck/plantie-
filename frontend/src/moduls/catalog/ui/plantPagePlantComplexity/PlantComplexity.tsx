import Svg from "../../../../shared/ui/design-system/svg/svg";
import styles from './PlantComplexity.module.css'
import {PlantGenderData} from "@/mock/catalog";
interface PlantComplexityProps {
    activePlantByGenderFromCatalog: PlantGenderData
}


function PlantComplexity({activePlantByGenderFromCatalog}: PlantComplexityProps) {
    const rating = activePlantByGenderFromCatalog.complexity

    return (
        <div className={styles.complexityWrapper}>
            <div className={styles.leafList}>
                {[1, 2, 3].map((el) => (
                    <Svg
                        key={el}
                        variants={el <= rating ? 'leaf' : 'leafEmpty'}
                    />
                ))}
            </div>

            <p>complexity</p>
        </div>
    )
}

export default PlantComplexity