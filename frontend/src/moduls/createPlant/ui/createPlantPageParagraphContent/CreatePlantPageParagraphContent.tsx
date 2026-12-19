import {PlantGenderData, Tabs} from "@/mock/catalog";
import Input from "@/shared/ui/design-system/inputs/input";
import styles from './CreatePlantPageParagraphContent.module.css'
import Button from "@/shared/ui/design-system/buttons/Button";

interface CreatePlantPageParagraphContentProps {
    plantTab: Tabs
    activeParagraph: string
    changeFormHandler: (plant: PlantGenderData) => void
    activePlant: PlantGenderData
}

export default function CreatePlantPageParagraphContent({plantTab, activeParagraph, changeFormHandler, activePlant}: CreatePlantPageParagraphContentProps) {
    // мы должны взять пол, определить расение которое щас кликнуто и передать растение
    //оно уже есть- это activePlant
    //так у него есть активный параграф и у нас есть changeFormHandler - его надо прокинуть сюда, чтобы записывать результат
    // и через value показывать description именно активного параграфа, т.е для этого сравниваем activeParagraph и plantTab.title
    //plantTab это и есть активное растение нам нужно нвйи в tabContent title = activeParagraph
    const active = plantTab.tabContent.find(p => p.title === activeParagraph)
    if (!active || typeof active.description !== 'string') return null

    const setDescription = (text: string) =>
        changeFormHandler({
            ...activePlant,
            tabs: activePlant.tabs.map(tab =>
                tab.tabName !== plantTab.tabName ? tab : {...tab, tabContent: tab.tabContent.map(p => p.title === activeParagraph ? { ...p, description: text } : p),}
            ),
        })

    const typeCheck = (el: unknown): el is Tabs[] => {
        return (
            typeof el === 'object' &&
            el !== null &&
            'tabName' in el &&
            typeof el.tabName === 'string' &&
            'tabContent' in el &&
            Array.isArray(el.tabContent)
        ) ;

    }

    const savePlant = () => {
        //обжект энтрис
        Object.values(activePlant).map(el => {

            if (typeof el === "string" || typeof el === "number" ) {
                console.log(typeof el)
            }
            if (typeCheck(el)) {
                console.log('meow')
            }
        })
    }

    return <div className={styles.ParagraphContentWrapper}>
        <Input value={active.description} onChange={e => setDescription(e.target.value)} />
        <Button buttonType={'primary'} func={savePlant}>Сохранить все данные</Button>
    </div>

}