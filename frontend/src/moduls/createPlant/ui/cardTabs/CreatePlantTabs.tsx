"use client"

import styles from './CreateCardTabs.module.css'
import PageCardTabs from "@/moduls/catalog/ui/plantPageCardTabs/PageCardTabs";
import PlantPageTabContent from "@/moduls/catalog/ui/plantPageTabContent/PlantPageTabContent";
import {PlantGenderData, Tabs} from "@/mock/catalog";
import {Dispatch} from "react";
interface CreatePlantTabsProps {
    plantForm: PlantGenderData[],
    activeTab: string,
    activePlant: PlantGenderData,
    changeFormHandler: (plant: PlantGenderData) => void
    setActiveTab: Dispatch<string>
    isEditing: boolean
    activeParagraph: string
    setActiveParagraph: (paragraph: string) => void
}



function CreatePlantTabs({activePlant, activeTab, changeFormHandler, setActiveTab, isEditing, activeParagraph, setActiveParagraph}:CreatePlantTabsProps) {
    console.log(activePlant)
    const plantTabs = activePlant.tabs

    const getTabs = () => plantTabs.map(tab => tab.tabName)
    const getActiveTab = () => {
        return plantTabs.find(tab => tab.tabName === activeTab) as Tabs
    }


    return (
        <div className={styles.pageCardTabsWrapper}>
            <PageCardTabs tabs={getTabs()} activeTab={activeTab} setActiveTab={setActiveTab}/>
            <PlantPageTabContent plantTab={getActiveTab()}
                                 isEditing={isEditing}
                                 changeFormHandler={changeFormHandler}
                                 activePlant={activePlant}
                                 activeParagraph={activeParagraph}
                                 setActiveParagraph={setActiveParagraph}
            />
        </div>
    )
}

export default CreatePlantTabs