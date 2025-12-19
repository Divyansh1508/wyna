import { Card, CardActionArea, CardActions, Rating, CardContent, Typography, Button, Box, Badge } from '@mui/material';
import { AiFillHeart, AiOutlineHeart, AiOutlineShoppingCart } from 'react-icons/ai';
import styles from './ProductCard.module.css'
import { useContext, useState } from 'react';
import { ContextFunction } from '../../../Context/Context';

export default function ProductCard({ prod }) {
    const { wishlistData, setWishlistData } = useContext(ContextFunction);
    const [isWishlisted, setIsWishlisted] = useState(
        wishlistData?.some(item => item._id === prod._id)
    );

    const toggleWishlist = () => {
        setIsWishlisted(!isWishlisted);
        // You can add API call here to update backend
    };

    return (
        <Card className={styles.main_card}>
            <Box className={styles.card_header}>
                <Badge 
                    badgeContent={isWishlisted ? 1 : 0} 
                    className={styles.wishlist_badge}
                >
                    <Box 
                        className={styles.wishlist_btn}
                        onClick={toggleWishlist}
                    >
                        {isWishlisted ? (
                            <AiFillHeart className={styles.wishlist_icon_active} />
                        ) : (
                            <AiOutlineHeart className={styles.wishlist_icon} />
                        )}
                    </Box>
                </Badge>
            </Box>

            <CardActionArea className={styles.card_action}>
                <Box className={styles.cart_box}>
                    <img alt={prod.name} src={prod.image} loading='lazy' className={styles.cart_img} />
                    <Box className={styles.hover_overlay}>
                        <Button 
                            variant='contained' 
                            className={styles.view_btn}
                            startIcon={<AiOutlineShoppingCart />}
                        >
                            View Details
                        </Button>
                    </Box>
                </Box>
                
                <CardContent className={styles.card_content}>
                    <Typography className={styles.product_name}>
                        {prod.name.length > 25 ? prod.name.slice(0, 25) + '...' : prod.name}
                    </Typography>
                    <Typography className={styles.product_category}>
                        {prod.category || 'Saree'}
                    </Typography>
                </CardContent>
            </CardActionArea>

            <CardActions className={styles.card_actions}>
                <Box className={styles.price_rating}>
                    <Typography className={styles.price}>
                        ₹{prod.price?.toLocaleString()}
                    </Typography>
                </Box>
                <Box className={styles.rating_box}>
                    <Rating 
                        precision={0.5} 
                        name="read-only" 
                        value={prod.rating || 4} 
                        readOnly 
                        size='small'
                    />
                    <Typography className={styles.rating_count}>
                        ({prod.reviews?.length || 0})
                    </Typography>
                </Box>
            </CardActions>
        </Card>
    );
}
