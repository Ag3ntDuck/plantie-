import styles from "@/moduls/catalog/ui/plantPagePlantComplexity/PlantComplexity.module.css";
import {PlantGenderData, Tags} from "@/mock/catalog";
import Dropdown from "@/shared/ui/design-system/dropdowns/Dropdown";

interface CreatePlantComplexityProps {
    activePlant: PlantGenderData
    changeFormHandler: (plant: PlantGenderData) => void
}

const COMPLEXITY_OPTIONS: Tags[] = [
    { id: 1, description: 'easy', categoryId: 1 },
    { id: 2, description: 'medium', categoryId: 1  },
    { id: 3, description: 'hard', categoryId: 1  },
] as const

export default function CreatePlantComplexity({ activePlant, changeFormHandler }: CreatePlantComplexityProps) {
    const selectedTags = COMPLEXITY_OPTIONS.filter(el => activePlant.complexity === el.id).map(el => el.description)
    const changeTagsHandler = (values: string[]) => {
        const selectedIds = COMPLEXITY_OPTIONS
            .filter(tag => values.includes(tag.description))
            .map(tag => tag.id)
        console.log(selectedIds)
        changeSelectedTags(selectedIds)
    }

    const changeSelectedTags = (selectedIds: number[]) => {
        changeFormHandler({
            ...activePlant,
            complexity:  selectedIds[0]
        })
    }

    return (
        <div className={styles.complexityWrapper}>
            <p>Выбрать сложность ухода</p>
            <Dropdown isMultiple={false} content={COMPLEXITY_OPTIONS} firstElementValue={selectedTags} setFirstElementValue={changeTagsHandler} placeholder={'сложность'}/>
        </div>
    )
}