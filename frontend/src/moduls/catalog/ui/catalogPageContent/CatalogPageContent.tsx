import {useEffect, useState} from "react";
import {makeRequest} from "@/mock/requests";
import {Catalog} from "@/mock/catalog";
import PlantCard from "../plantCards/PlantCard";
import styles from './CatalogPageContent.module.css'
import {useParams} from "next/navigation";

function CatalogPageContent() {
    const [response, setResponse] = useState<Catalog[]>([]);
    const getCatalog =  async ()  => {
        try  {
            const resp = await makeRequest('catalog') as Catalog[];
            setResponse(resp)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        const init = async () => {
            await getCatalog()
        }
        init().then()
        console.log(response)
    }, [])

    // const responseFiltered =
    //
    //     response?.filter(el => {
    //         // el.genders.female.plantCare.soil.label,
    //
    //
    //         const filterFemale = [
    //             el.genders.female.tabs
    //             el.genders.female.watering.label,
    //             el.genders.female.humidity.label
    //         ]
    //
    //         const filterMale = [
    //             el.genders.male.light.label,
    //             el.genders.male.watering.label,
    //             el.genders.male.humidity.label
    //         ]
    //
    //
    //         return value.every((filter, index) => {
    //             if (filter === 'все') {
    //                 return true;
    //             }
    //
    //             return filterFemale[index] === filter && filterMale[index] === filter;
    //             // return filterFemale.includes(filter);
    //         });
    //
    //     })



    return (
        <div className={styles.cardsWrapper}>
            {response.map(catalogPlant => {
                console.log(catalogPlant)
               return (

                       <PlantCard catalog={catalogPlant}/>

               )
            })}
        </div>
    )
}

export default  CatalogPageContent