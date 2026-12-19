import styles from './PlantRating.module.css'
import {PlantGenderData} from "@/mock/catalog";
import Svg from "@/shared/ui/design-system/svg/svg";
interface PlantRatingProps {
    activePlantByGenderFromCatalog: PlantGenderData
}


function PlantRating({activePlantByGenderFromCatalog}: PlantRatingProps) {
    const rating = Math.floor(activePlantByGenderFromCatalog.rating)
    console.log('rating:', activePlantByGenderFromCatalog.rating)
    console.log('floor:', rating)
    return (
        <div className={styles.ratingWrapper}>
            <div className={styles.leafList}>
                {[1, 2, 3, 4, 5].map((el) => (
                    <Svg
                        key={el}
                        variants={el <= rating ? 'leaf' : 'leafEmpty'}
                    />
                ))}
            </div>

            <p>rating</p>
        </div>
    )
}

export default PlantRating