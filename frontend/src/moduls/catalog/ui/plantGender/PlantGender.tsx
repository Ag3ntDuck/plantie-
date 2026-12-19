import Button from "@/shared/ui/design-system/buttons/Button";
import {GenderSelect} from "@/mock/catalog";
import styles from './PlantGender.module.css'

interface PlantGenderProps {
    changeGenderSetHandler: (genderSelect: GenderSelect) => void
    isActiveGender: GenderSelect
    isEditing: boolean
}


export default function PlantGender({changeGenderSetHandler, isActiveGender, isEditing}:PlantGenderProps) {
    return (
        <div className={styles.plantNameGenderWrapper}>
        <Button buttonType={'primary'} buttonClass={`${isActiveGender === GenderSelect.FEMALE ? 'active' : ''}`} func={() => changeGenderSetHandler(GenderSelect.FEMALE)}>♀</Button>
        <Button buttonType={'primary'} buttonClass={`${isActiveGender === GenderSelect.MALE ? 'active' : ''}`} func={() => changeGenderSetHandler(GenderSelect.MALE)}>♂</Button>
            {isEditing && (
                <Button
                    buttonType={'primary'}
                    buttonClass={`${isActiveGender === GenderSelect.BOTH ? 'active' : ''}`}
                    func={() => changeGenderSetHandler(GenderSelect.BOTH)}
                >
                    ⚥
                </Button>
            )}
    </div>
    )
}