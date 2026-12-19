"use client"
import PlantCard from "../../../moduls/catalog/ui/plantCards/PlantCard";
import styles from './aboutPageCards.module.css'
import {useEffect, useState} from "react";
import type {Catalog} from "@/mock/catalog";
import {makeRequest} from "@/mock/requests";
import Link from "next/link";
import PlantName from "@/moduls/catalog/ui/plantPagePlantName/PlantName";
import {useParams} from "next/navigation";



function AboutPageCards() {
    const [catalog, setCatalog] = useState<Catalog[]>([]);
    const getCatalog = async  () => {
        try {
            const resp  =  await makeRequest('catalog') as Catalog[]
            if (!resp) return
            setCatalog(resp)
        }
        catch(err) {
            console.log(err)
        }

    }

    useEffect(() => {
        const init = async () => {
            await getCatalog()
        }
        init().then()

    }, [])

    return (
        <div className={styles.hmmm}>
            <div className={styles.helpme}>
                <div className={styles.aboutHeader}>
                    <h1>Popular plants</h1>
                    <p>View all →</p>
                </div>
                <div className={styles.cardsWrapper}>
                    {catalog.map(plant => <PlantCard catalog={plant}/>)}
                </div>

            </div>

        </div>
    )
}

export default AboutPageCards