import Button from "../../../../shared/ui/design-system/buttons/Button";
import styles from './PageCardTabs.module.css'
import React, {Dispatch} from "react";

interface PageCardTabsProps {
    tabs: string[],
    activeTab: string,
    setActiveTab: Dispatch<string>
}

function PageCardTabs({tabs, activeTab, setActiveTab}:PageCardTabsProps ) {
    const isActiveTab = (tabTitle: string) => tabTitle === activeTab
    const changeTab = (event: React.MouseEvent<HTMLButtonElement>) => {
        setActiveTab(event.currentTarget.innerText)
    }

    return (
        <div className={styles.pageCardTabsWrapper}>
            {tabs.map(tabTitle => <Button
                func={(event) => changeTab(event)}
                buttonType={'withoutBg'}
                buttonClass={`${isActiveTab(tabTitle) ? 'active' : ''}`} >
                {tabTitle}
            </Button>)}
        </div>
    )
}

export default PageCardTabs