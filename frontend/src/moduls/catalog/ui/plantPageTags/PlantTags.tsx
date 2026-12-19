import {PlantGenderData, Tags} from "@/mock/catalog";
import {useEffect, useState} from "react";
import {makeRequest} from "@/mock/requests";
import Button from "@/shared/ui/design-system/buttons/Button";

interface PlantTagsProps {
    activePlantByGenderFromCatalog: PlantGenderData
}


function PlantTags({activePlantByGenderFromCatalog}: PlantTagsProps) {
    const [tags, setTags] = useState<Tags[]>([])
    //id i descr
    //1 2 2
    useEffect(() => {
        const getCatalog = async () => {
            try {
                const resp = await makeRequest('tags') as Tags[]
                if (resp) setTags(resp)
            } catch(err) {
                console.log(err)
            }
        }

        getCatalog().then()
    }, [])
    const plantTags = activePlantByGenderFromCatalog.tags
    const tagsNames = tags.filter(el => plantTags.includes(el.id)).map(el => el.description)

    console.log(tagsNames)

    return (
        <div >
            {tagsNames.map(tag => {
                return (
                    <Button buttonType={'secondary'}>{tag}</Button>
                )
            })}
        </div>
    )
}

export default PlantTags

