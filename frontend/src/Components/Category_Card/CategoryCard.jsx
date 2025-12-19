import React from 'react'
import styles from './Category.module.css'
import { Link } from 'react-router-dom'
import { Box, Typography, Button } from '@mui/material'
import { FiArrowRight } from 'react-icons/fi'

const CategoryCard = ({ data }) => {
    return (
        <Link to={`product/type/${data.name.toLowerCase()}`} className={styles.link}>
            <Box className={styles.mainCard}>
                <Box className={styles.imageContainer}>
                    <img src={data.img} alt={data.name} className={styles.mainImg} loading='lazy' />
                    <Box className={styles.overlay}>
                        <Button 
                            variant='contained' 
                            className={styles.exploreBtn}
                            endIcon={<FiArrowRight />}
                        >
                            Shop Now
                        </Button>
                    </Box>
                </Box>
                <Box className={styles.content}>
                    <Typography className={styles.imgTitle}>
                        {data.name}
                    </Typography>
                </Box>
            </Box>
        </Link>
    )
}

export default CategoryCard
