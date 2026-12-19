
import styles from './CreatePlantTag.module.css'
import {makeRequest} from "@/mock/requests";
import {Catalog, Category, PlantGenderData, Tags} from "@/mock/catalog";
import {useEffect, useState} from "react";
import Dropdown from "@/shared/ui/design-system/dropdowns/Dropdown";
import Button from "@/shared/ui/design-system/buttons/Button";

interface CreatePlantTagsProps {
    changeFormHandler: (plant: PlantGenderData) => void
    activePlant: PlantGenderData
    activeParagraph: string
}

function CreatePlantTags({
                             changeFormHandler,
                             activePlant,
                             activeParagraph
                         }: CreatePlantTagsProps) {
    const [tags, setTags] = useState<Tags[]>([])
    const [tagsCatalog, setTagsCatalog] = useState<Category[]>([])
    //теперь мы должны чекать какой там щас открыт, брать цифру по ней проходить по тегами



    useEffect(() => {
        const getCatalog = async () => {
            try {
                const resp = await makeRequest('tags') as Tags[]
                if (resp) setTags(resp)
            } catch(err) {
                console.log(err)
            }
        }
        const getTagCatalog = async () => {
            try {
                const resp = await makeRequest('tagsCategories') as Category[]
                if (resp) setTagsCatalog(resp)
            } catch(err) {
                console.log(err)
            }
        }

        getTagCatalog().then()
        getCatalog().then()
    }, [])
    //мы нашли нужную категорию
    //теперь по ней нужно найти теги
    const activeTabId = tagsCatalog.filter(el =>  activeParagraph === el.title )
    const tagById = tags.filter(el => el.categoryId === activeTabId[0].id)

    const changeSelectedTags = (selectedIds: number[]) => {
        const currentCategoryIds = tagById.map(tag => tag.id)

        changeFormHandler({
            ...activePlant,
            tags: [
                ...activePlant.tags.filter(
                    id => !currentCategoryIds.includes(id)
                ),
                ...selectedIds
            ]
        })
    }

    const selectedTags = tagById.filter(tag => activePlant.tags.includes(tag.id)).map(tag => tag.description)

    const changeTagsHandler = (values: string[]) => {
        const selectedIds = tagById
            .filter(tag => values.includes(tag.description))
            .map(tag => tag.id)

        changeSelectedTags(selectedIds)
    }

    return (
        <div className={styles.plantTagsList}>
            <p>Добавить теги для <span>{activeParagraph}</span></p>
            <Dropdown
                content={tagById}
                isMultiple={true}
                firstElementValue={selectedTags}
                setFirstElementValue={changeTagsHandler}
                placeholder={'+'}
            />
        </div>
    )
}

export default CreatePlantTags
