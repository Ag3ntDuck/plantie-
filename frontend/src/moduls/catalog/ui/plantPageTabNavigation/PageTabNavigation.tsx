import Button from "../../../../shared/ui/design-system/buttons/Button";
import styles from './PageTabNavigation.module.css'
import Svg from "../../../../shared/ui/design-system/svg/svg";
import React, {Dispatch, MouseEventHandler} from "react";
interface PageTabNavigationProps {
    plantParagraphs: any
    activeParagraph: string
    setActiveParagraph: Dispatch<string>
}

function PageTabNavigation({plantParagraphs, activeParagraph, setActiveParagraph}: PageTabNavigationProps) {
    const isActiveParagraph = (paragraphTitle: string) => paragraphTitle === activeParagraph
    const changeParagraph = (event: React.MouseEvent<HTMLButtonElement>) => {
       setActiveParagraph(event.currentTarget.innerText)
    }

    return (
        <div className={styles.tabNavigationWrapper}>
            <div className={styles.navigationList}>
                {plantParagraphs.map((paragraphTitle: string) => <Button
                    func={(event) => changeParagraph(event)}
                    buttonType={'withoutBg'}
                    buttonClass={`${isActiveParagraph(paragraphTitle)  ? 'active' : ''}`} >
                    {paragraphTitle}
                </Button>)}
            </div>
        </div>
    )
}

export default PageTabNavigation