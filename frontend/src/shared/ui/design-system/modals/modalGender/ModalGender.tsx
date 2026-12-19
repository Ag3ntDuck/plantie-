import Modal from "@/shared/ui/design-system/modals/modalGeneral/Modal";
import Button from "@/shared/ui/design-system/buttons/Button";

interface GenderConfirmModalProps {
    onAnswer: (answer: number) => void
}

export default function ModalGender({
                                               onAnswer
                                           }: GenderConfirmModalProps) {
    return (
        <Modal
            title="Переключение на общий вариант"
            onClose={() => onAnswer(-1)}
        >
            <p>Какие данные сохранить?</p>

            <Button buttonType={'primary'} func={() => onAnswer(1)}>Мужские</Button>
            <Button buttonType={'primary'} func={() => onAnswer(2)}>Женские</Button>
            <Button buttonType={'primary'} func={() => onAnswer(0)}> Очистить форму</Button>
            {/*<button onClick={() => onAnswer(1)}>*/}
            {/*    Мужские*/}
            {/*</button>*/}

            {/*<button onClick={() => onAnswer(2)}>*/}
            {/*    Женские*/}
            {/*</button>*/}

            {/*<button onClick={() => onAnswer(0)}>*/}
            {/*   Очистить форму*/}
            {/*</button>*/}
        </Modal>
    )
}