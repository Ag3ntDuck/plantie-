"use client"
import styles from "@/moduls/createPlant/ui/createPage/CreatePlantPage.module.css";
import {useEffect, useState} from "react";
import CreatePlantImage from "@/moduls/createPlant/ui/createImage/CreatePlantImage";
import {type Catalog, GenderSelect, PlantGenderData} from "@/mock/catalog";
import CreatePlantHeader from "@/moduls/createPlant/ui/createPlantPageHeader/CreatePlantHeader";
import CreatePlantTabs from "@/moduls/createPlant/ui/cardTabs/CreatePlantTabs";
import {useParams} from "next/navigation";
import {makeRequest} from "@/mock/requests";
import ModalGender from "@/shared/ui/design-system/modals/modalGender/ModalGender";
import CreatePlantName from "@/moduls/createPlant/ui/createPlantName/CreatePlantName";
import PlantName from "@/moduls/catalog/ui/plantPagePlantName/PlantName";
import PlantImage from "@/moduls/catalog/ui/plantPageImage/PlantImage";

interface CreatePlantPageProps {
    isEditing: boolean
}


export default function CreatePlantPage({isEditing}: CreatePlantPageProps) {
    const [activeTab, setActiveTab] = useState<string>('Care')
    const [isActiveGender, setIsActiveGender] = useState<GenderSelect>(
        isEditing ? GenderSelect.BOTH : GenderSelect.MALE
    )
    const { id } = useParams();
    const [catalog, setCatalog] = useState<Catalog[]>([]);
    const [loading, setLoading] = useState(true)
    const [activeParagraph, setActiveParagraph] = useState<string>('Watering')

    const DEFAULT_PLANT_FORM: PlantGenderData = {
        name: '',
        latinName: '',
        tags: [],
        genderSet: GenderSelect.BOTH,
        rating: 4,
        images: [],
        complexity: 3,
        tabs: [
            {
                tabName: 'Care',
                tabContent: [
                    {
                        title: 'Watering',
                        description: ''
                    },
                    {
                        title: 'Light',
                        description: 'svetim 1 rz'
                    },
                    {
                        title: 'Temperature',
                        description: 'teplo 1 rz'
                    },
                    {
                        title: 'Humidity',
                        description: 'увлажняем 1 rz'
                    },
                    {
                        title: 'Repotting',
                        description: 'peresachivaem 1 rz'
                    },
                    {
                        title: 'Soil',
                        description: 'черноземим 1 rz'
                    },
                    {
                        title: 'Fertilising',
                        description: 'срем 1 rz'
                    }

                ]
            },
            {
                tabName: 'Common problems',
                tabContent: [
                    {
                        title: 'Частота проблем',
                        description: 'дохуя'
                    },
                    {
                        title: 'Описание проблем',
                        description: 'adad'
                    },
                    {
                        title: 'Решение проблем',
                        description: 'asdsdsdsa...'
                    },
                ]
            },
            {
                tabName: 'Plant life characteristics',
                tabContent: [
                    {
                        title: 'Время жизни растения',
                        description: ''
                    },
                    {
                        title: 'Сезон увядания растения',
                        description: ''
                    },
                    {
                        title: 'Сезонность растения ',
                        description: ''
                    },
                    {
                        title: 'Время посадки растения ',
                        description: ''
                    },
                ]
            },
            {
                tabName: 'Plant flower characteristics',
                tabContent: [
                    {
                        title: 'Тип соцветия',
                        description: ''
                    },
                    {
                        title: 'Цвет цветка',
                        description: ''
                    },
                    {
                        title: 'Тип паттерна цветка',
                        description: ''
                    },
                    {
                        title: 'Цвета паттерна цветка',
                        description: ''
                    },
                ]
            },
            {
                tabName: 'Plant color characteristics',
                tabContent: [
                    {
                        title: 'Цвет растения',
                        description: ''
                    },
                    {
                        title: 'Тип паттерна растения',
                        description: ''
                    },
                    {
                        title: 'Цвета паттерна растения',
                        description: ''
                    },
                ]
            }
        ]
        //v-for каждый tab и в нем v-for

    }
    const [plantForm, setPlantForm] = useState<PlantGenderData[]>([structuredClone(DEFAULT_PLANT_FORM)])
    const [genderModal, setGenderModal] = useState<{
        resolve: (answer: number) => void
    } | null>(null)

    const confirmGenderModal = (): Promise<number> => {
        return new Promise((resolve) => {
            setGenderModal({ resolve })
        })
    }

    const handleGenderModalAnswer = (answer: number) => {
        genderModal?.resolve(answer)
        setGenderModal(null)
    }

    useEffect(() => {
        const init = async () => {
            await getCatalog()
        }
        init().then()

    }, [])



    const getCatalog = async  () => {
        try {
            setLoading(true)
            const resp  =  await makeRequest('catalog') as Catalog[]
            if (!resp) return
            setCatalog(resp)
        }
        catch(err) {
            console.log(err)
        }
        finally {
            setLoading(false)
        }

    }



    const findPlantById = catalog.find(p => Number(p.id) === Number(id))
    const activePlantByGenderFromCatalog: PlantGenderData =
        (findPlantById
            ? Object.values(findPlantById.genders).find(p => p.genderSet === isActiveGender)
            : undefined) ?? DEFAULT_PLANT_FORM



    const activePlant = isEditing
        ? plantForm.find(el => el.genderSet === isActiveGender) ?? DEFAULT_PLANT_FORM
        : activePlantByGenderFromCatalog

    const changeFormHandler = (plantPayload: PlantGenderData) => {
        setPlantForm((prevState) => prevState.map(el => el.genderSet === isActiveGender ? plantPayload : el))
    }
    //это на кнопку гендеров
    const changeGenderSetHandler = async (genderSelect: GenderSelect) => {


        if (genderSelect === isActiveGender) return


        if (!isEditing) {
            setIsActiveGender(genderSelect)
            return
        }

        const canSwitch = await newGenderSetHandler(genderSelect)

        if (canSwitch) {
            setIsActiveGender(genderSelect)
        }
    }

    const newGenderSetHandler = async (
        genderSelect: GenderSelect
    ): Promise<boolean> => {

        if (
            isActiveGender === GenderSelect.BOTH &&
            genderSelect !== GenderSelect.BOTH
        ) {
            setPlantForm(prevState => {
                const bothPlant = prevState.find(
                    el => el.genderSet === GenderSelect.BOTH
                )

                if (!bothPlant) return prevState

                return [
                    {
                        ...structuredClone(bothPlant),
                        genderSet: GenderSelect.MALE
                    },
                    {
                        ...structuredClone(bothPlant),
                        genderSet: GenderSelect.FEMALE
                    }
                ]
            })

            return true
        }


        if (
            isActiveGender !== GenderSelect.BOTH &&
            genderSelect !== GenderSelect.BOTH
        ) {
            return true
        }



        if (genderSelect === GenderSelect.BOTH) {


            const answer = await confirmGenderModal()


            if (answer === -1) {
                return false
            }


            if (answer === 1 || answer === 2) {

                const selectedGender = answer === 1
                    ? GenderSelect.MALE
                    : GenderSelect.FEMALE

                const selectedPlant = plantForm.find(
                    el => el.genderSet === selectedGender
                )

                if (!selectedPlant) return false

                setPlantForm([
                    {
                        ...structuredClone(selectedPlant),
                        genderSet: GenderSelect.BOTH
                    }
                ])
            }

            // галя отмена
            if (answer === 0) {
                setPlantForm([
                    structuredClone(DEFAULT_PLANT_FORM)
                ])
            }

            return true
        }

        return false
    }




    return <div >
        {!loading &&
            <div className={styles.plantPageWrapper}>

                {isEditing ? <CreatePlantImage activePlant={activePlant}  changeFormHandler={changeFormHandler}/> : <PlantImage />}

                <div className={styles.plantPageContent}>
                    <CreatePlantHeader activePlant={activePlant}
                                       changeFormHandler={changeFormHandler}
                                       isEditing={isEditing}
                                       activePlantByGenderFromCatalog={activePlantByGenderFromCatalog}
                                       changeGenderSetHandler={changeGenderSetHandler}
                                       isActiveGender={isActiveGender}
                                       activeParagraph={activeParagraph}

                    />
                    <CreatePlantTabs plantForm={plantForm}
                                     activeTab={activeTab}
                                     activePlant={activePlant}
                                     isEditing={isEditing}
                                     changeFormHandler={changeFormHandler}
                                     setActiveTab={setActiveTab}
                                     activeParagraph={activeParagraph}
                                     setActiveParagraph={setActiveParagraph}

                    />
                </div>

                {genderModal && (
                    <ModalGender
                        onAnswer={handleGenderModalAnswer}
                    />
                )}
            </div>

        }
        {loading && <p>грузим....</p>}
    </div>
}