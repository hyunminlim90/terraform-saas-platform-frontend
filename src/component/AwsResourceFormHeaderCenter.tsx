import React from 'react';
import { IconButton, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

import '../css/aws-resource-create-page.css';
import '../css/nav.css';

import { GlobalContext } from '../context/GlobalContext';

const AwsResourceFormHeaderCenter: React.FC = () => {

    const {
        createFormKeys,

        currentFormIndex,
        setCurrentFormIndex
    } = React.useContext(GlobalContext);

    return (
        <>
            {
                createFormKeys.length > 0 && (
                    <div className='aws-resource-create-page-slider-container'>

                        <IconButton onClick={() => setCurrentFormIndex(i => Math.max(i - 1, 0))}>
                            <ChevronLeft />
                        </IconButton>

                        <Typography variant="body2">
                            {createFormKeys.length === 0 ? 0 : currentFormIndex + 1} / {createFormKeys.length}
                        </Typography>

                        <IconButton onClick={() => setCurrentFormIndex(i => Math.min(i + 1, createFormKeys.length - 1))}>
                            <ChevronRight />
                        </IconButton>
                    </div>
                )
            }
        </>
    )
}

export default AwsResourceFormHeaderCenter;
