import PageTabNavigation from "../plantPageTabNavigation/PageTabNavigation";
import styles from './PageTabContent.module.css'
import PlantPageParagraphContent from "@/moduls/catalog/ui/plantPageParagraphContent/PlantPageParagraphContent";
import CreatePlantPageParagraphContent from "@/moduls/createPlant/ui/createPlantPageParagraphContent/CreatePlantPageParagraphContent";
import {useState} from "react";
import {Catalog, PlantGenderData, TabContent, Tabs} from "@/mock/catalog";
interface PlantPageTabContentProps {
    plantTab: Tabs,
    isEditing: boolean,
    changeFormHandler: (plant: PlantGenderData) => void
    activePlant: PlantGenderData
    activeParagraph: string
    setActiveParagraph: (paragraph: string) => void
}



function PlantPageTabContent({plantTab, isEditing = false, changeFormHandler, activePlant, activeParagraph, setActiveParagraph}:PlantPageTabContentProps) {
    const getParagraphs = () => {
       return plantTab.tabContent.map((paragraph: TabContent) => paragraph.title)
    }


    return (
        <div className={styles.tabContentWrapper}>
            <PageTabNavigation plantParagraphs={getParagraphs()}
                               activeParagraph={activeParagraph}
                               setActiveParagraph={setActiveParagraph}
            />
            {isEditing ? <CreatePlantPageParagraphContent plantTab={plantTab}
                                                          activeParagraph={activeParagraph}
                                                          changeFormHandler={changeFormHandler}
                                                          activePlant={activePlant}
            /> : <PlantPageParagraphContent activePlant={activePlant}  plantTab={plantTab} activeParagraph={activeParagraph}/>}
        </div>
    )
}

export default PlantPageTabContent