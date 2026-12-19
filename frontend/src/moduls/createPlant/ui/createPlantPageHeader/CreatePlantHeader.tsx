import CreatePlantName from "@/moduls/createPlant/ui/createPlantName/CreatePlantName";
import {GenderSelect, PlantGenderData} from "@/mock/catalog";
import PlantName from "@/moduls/catalog/ui/plantPagePlantName/PlantName";
import CreatePlantLatinName from "@/moduls/createPlant/ui/createPlantLatinName/CreatePlantLatinName";
import PlantLatinName from "@/moduls/catalog/ui/plantLatinName/PlantLatinName";
import PlantGender from "@/moduls/catalog/ui/plantGender/PlantGender";
import styles from './CreatePlantHeader.module.css'
import Button from "@/shared/ui/design-system/buttons/Button";
import Svg from "@/shared/ui/design-system/svg/svg";
import Link from "next/link";
import PlantComplexity from "@/moduls/catalog/ui/plantPagePlantComplexity/PlantComplexity";
import CreatePlantComplexity from "@/moduls/createPlant/ui/createPlantComplexity/CreatePlantComplexity";
import PlantRating from "@/moduls/catalog/ui/plantRating/PlantRating";
import CreatePlantTags from "@/moduls/createPlant/ui/tags/CreatePlantTags";
import PlantTags from "@/moduls/catalog/ui/plantPageTags/PlantTags";

interface CreatePlantHeaderProps {
    isEditing: boolean
    activePlant: PlantGenderData
    changeFormHandler: (plant: PlantGenderData) => void
    activePlantByGenderFromCatalog: PlantGenderData
    changeGenderSetHandler: (genderSelect: GenderSelect) => void
    isActiveGender: GenderSelect
    activeParagraph: string
}

export default function CreatePlantHeader({
                                              isEditing,
                                              activePlant,
                                              changeFormHandler,
                                              activePlantByGenderFromCatalog,
                                              changeGenderSetHandler,
                                              isActiveGender,
                                              activeParagraph

                                          }: CreatePlantHeaderProps) {
    return (
        <div className={styles.headerWrapper}>
            <div className={styles.headerWrapperName}>
                <div className={styles.headerNameContent}>
                    <div>
                        {isEditing
                            ? <CreatePlantName activePlant={activePlant} changeFormHandler={changeFormHandler}/>
                            : <PlantName activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}/>}
                    </div>
                    <div>
                        <PlantGender changeGenderSetHandler={changeGenderSetHandler} isActiveGender={isActiveGender} isEditing={isEditing}/>
                    </div>
                </div>

                <div>
                    {isEditing
                        ? <CreatePlantLatinName activePlant={activePlant} changeFormHandler={changeFormHandler}/>
                        : <PlantLatinName activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}/>}
                </div>

                <div className={styles.headerTags}>
                    {isEditing
                        ? <CreatePlantTags activePlant={activePlant} changeFormHandler={changeFormHandler} activeParagraph={activeParagraph}/>
                        : <PlantTags activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}/>
                    }
                </div>
            </div>

            <div className={'test'}>

                    {!isEditing && <PlantRating activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}/>}

                    {isEditing
                        ? <CreatePlantComplexity activePlant={activePlant} changeFormHandler={changeFormHandler}/>
                        : <PlantComplexity activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}/>}


                    {!isEditing &&
                        <Link href={'/profile'} className={styles.buttonLink}>
                            <Button buttonClass={styles.navigationFavorite} buttonType='primary'>
                                <p>Favorite</p>
                                <Svg variants={'favorite'}/>
                            </Button>
                        </Link>
                    }

            </div>




        </div>
    )
}