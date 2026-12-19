import styles from './PlantCard.module.css'
import Svg from "../../../../shared/ui/design-system/svg/svg";
import type {Catalog} from "@/mock/catalog";
import image from '../../../../shared/assets/img/pictures/plantPlaceholder.png'
import Button from "@/shared/ui/design-system/buttons/Button";
import Link from "next/link";

interface PlantCardProps {
    catalog: Catalog
}


function PlantCard({catalog}: PlantCardProps) {


    return <div className={styles.cardListWrapper}>

        <Link href={`/plants/${catalog.id}`}>
            <div className={styles.cardListImageWrapper}>
                <img src={image.src} className={styles.cardListImage}/>
                <Svg variants={'vetka'}/>
                <Svg variants={'vetkaRight'}/>
            </div>

            <div className={styles.cardListName}>
                <p>{catalog.genders.male.name}</p>
            </div>
            <div className={styles.cardDescription}>
                <p>описание типа</p>
            </div>
        </Link>


    </div>
}

export default PlantCard