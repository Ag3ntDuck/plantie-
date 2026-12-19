import {PlantGenderData, Tabs} from "@/mock/catalog";

interface PlantPageParagraphContentProps {
    activePlant: PlantGenderData
    activeParagraph: string
    plantTab: Tabs

}

export default function PlantPageParagraphContent({activePlant, activeParagraph, plantTab}: PlantPageParagraphContentProps) {
    //у нас есть активнок растение и активный параграф, нужно найти в растении параграф и отрендерить
    const active = plantTab.tabContent.find(p => p.title === activeParagraph)

    return (
        <div>
            {active?.description}
        </div>
    )
}