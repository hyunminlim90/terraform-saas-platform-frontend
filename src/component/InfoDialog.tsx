import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

import "../css/info-dialog.css";

import { AwsResourceFormSliderContext } from '../context/AwsResourceFormSliderContext';

interface InfoDialogProps {
    title?: string;
    description?: React.ReactNode;
    children?: React.ReactNode;
    defaultOpen?: boolean;
}

const InfoDialog: React.FC<InfoDialogProps> = ({ title, description, children, defaultOpen = true }) => {

    const {
        setIsPopupOpen
    } = React.useContext(AwsResourceFormSliderContext);

    const [open, setOpen] = useState(defaultOpen);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="dialog-overlay" />

                <Dialog.Content className="dialog-content">
                    <Dialog.Close 
                        className="dialog-close"
                        onClick={() => {
                            setIsPopupOpen(false);
                        }}                        
                    >
                        <span>&#10005;</span>
                    </Dialog.Close>

                    {
                        title ?
                            <Dialog.Title className="dialog-title">{title}</Dialog.Title>
                            :
                            <Dialog.Title>
                                <VisuallyHidden>
                                    정보 팝업
                                </VisuallyHidden>
                            </Dialog.Title>
                    }

                    {
                        description && <Dialog.Description className="dialog-desc">{description}</Dialog.Description>
                    }

                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default InfoDialog;
