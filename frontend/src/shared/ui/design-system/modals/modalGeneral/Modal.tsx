import styles from './Modal.module.css'
import Button from "@/shared/ui/design-system/buttons/Button";

interface ModalProps {
    title: string
    children: React.ReactNode
    onClose: () => void
}

export default function Modal({
                                  title,
                                  children,
                                  onClose
                              }: ModalProps) {
    return (
        <div className={styles.modalWrapper} onClick={onClose}>
            <div
                className={styles.modalContent}
                onClick={event => event.stopPropagation()}
            >

                <Button buttonType={'primary'} func={onClose}>X</Button>
                <h2>{title}</h2>

                {children}
            </div>
        </div>
    )
}