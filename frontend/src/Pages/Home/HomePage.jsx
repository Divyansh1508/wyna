import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Container, Typography, Box, Grid, Button, Card, CardContent, Avatar } from '@mui/material'
import { useContext } from 'react'
import { ContextFunction } from '../../Context/Context'
import CategoryCard from '../../Components/Category_Card/CategoryCard';
import BannerData from '../../Helpers/HomePageBanner';
import Carousel from '../../Components/Carousel/Carousel'
import SearchBar from '../../Components/SearchBar/SearchBar'
import CopyRight from '../../Components/CopyRight/CopyRight'
import { FaStar, FaShoppingCart, FaTruck, FaLock } from 'react-icons/fa'
import './HomePage.css'

const HomePage = () => {
    const { setCart } = useContext(ContextFunction)
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    let authToken = localStorage.getItem('Authorization')
    
    // Sample blog data
    const blogPosts = [
        {
            id: 1,
            title: 'How to Choose the Perfect Wedding Saree',
            excerpt: 'Learn the tips and tricks to select the ideal saree for your special day',
            date: 'Dec 15, 2025',
            image: 'https://via.placeholder.com/400x250?text=Wedding+Saree'
        },
        {
            id: 2,
            title: 'Saree Care Guide: Keep Your Saree Fresh',
            excerpt: 'Discover the best practices to maintain and care for your precious sarees',
            date: 'Dec 12, 2025',
            image: 'https://via.placeholder.com/400x250?text=Saree+Care'
        },
        {
            id: 3,
            title: 'Regional Saree Styles Explained',
            excerpt: 'Explore different traditional saree styles from various regions of India',
            date: 'Dec 10, 2025',
            image: 'https://via.placeholder.com/400x250?text=Regional+Sarees'
        }
    ]

    // Sample testimonials
    const testimonials = [
        {
            name: 'Priya Sharma',
            text: 'Beautiful sarees with excellent quality. The customer service is amazing!',
            rating: 5
        },
        {
            name: 'Anjali Verma',
            text: 'Found the perfect saree for my wedding. Highly recommended!',
            rating: 5
        },
        {
            name: 'Neha Patel',
            text: 'Fast delivery and authentic products. Love shopping here!',
            rating: 5
        }
    ]
    
    useEffect(() => {
        getCart()
        getProducts()
        window.scroll(0, 0)
    }, [])
    
    const getCart = async () => {
        if (authToken !== null) {
            try {
                const { data } = await axios.get(`${process.env.REACT_APP_GET_CART}`,
                    {
                        headers: {
                            'Authorization': authToken
                        }
                    })
                setCart(data);
            } catch (error) {
                console.error('Error fetching cart:', error)
            }
        }
    }

    const getProducts = async () => {
        try {
            const { data } = await axios.get(`${process.env.REACT_APP_ALL_PRODUCTS}`)
            setProducts(data)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching products:', error)
            setLoading(false)
        }
    }

    return (
        <>
            {/* Hero Section */}
            <Box className='hero-section'>
                <Carousel />
            </Box>

            {/* Main Content Container */}
            <Container maxWidth='xl' className='homepage-container'>
                
                {/* Search Bar Section */}
                <Box className='search-section'>
                    <SearchBar />
                </Box>

                {/* Trust Badges Section */}
                <Box className='trust-section'>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6} md={3}>
                            <Box className='trust-badge'>
                                <FaTruck className='trust-icon' />
                                <Typography variant='h6'>Free Shipping</Typography>
                                <Typography variant='body2'>On orders over ₹1000</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Box className='trust-badge'>
                                <FaLock className='trust-icon' />
                                <Typography variant='h6'>Secure Payment</Typography>
                                <Typography variant='body2'>100% secure transactions</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Box className='trust-badge'>
                                <FaStar className='trust-icon' />
                                <Typography variant='h6'>Authentic Quality</Typography>
                                <Typography variant='body2'>Genuine handwoven sarees</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Box className='trust-badge'>
                                <FaShoppingCart className='trust-icon' />
                                <Typography variant='h6'>Easy Returns</Typography>
                                <Typography variant='body2'>30 days money-back guarantee</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Featured Products Section */}
                <Box className='featured-section'>
                    <Box className='section-header'>
                        <Typography variant='h2' className='section-title'>
                            Featured Collections
                        </Typography>
                        <Typography variant='body1' className='section-subtitle'>
                            Discover our handpicked selection of exquisite sarees
                        </Typography>
                    </Box>
                    
                    <Grid container spacing={3} className='category-grid'>
                        {BannerData.map((data, index) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                                <CategoryCard data={data} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Shop by Category Section */}
                <Box className='shop-category-section'>
                    <Box className='section-header'>
                        <Typography variant='h2' className='section-title'>
                            Shop by Category
                        </Typography>
                        <Typography variant='body1' className='section-subtitle'>
                            Find your perfect saree by category
                        </Typography>
                    </Box>
                    
                    <Grid container spacing={2} className='category-buttons'>
                        {['Silk Sarees', 'Banarasi', 'Kanchipuram', 'Cotton Sarees', 'Festival Special', 'Wedding Collection'].map((cat, idx) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
                                <Button 
                                    fullWidth 
                                    className='category-btn'
                                    variant='outlined'
                                >
                                    {cat}
                                </Button>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Testimonials Section */}
                <Box className='testimonials-section'>
                    <Box className='section-header'>
                        <Typography variant='h2' className='section-title'>
                            Customer Testimonials
                        </Typography>
                        <Typography variant='body1' className='section-subtitle'>
                            What our happy customers say about us
                        </Typography>
                    </Box>
                    
                    <Grid container spacing={3} className='testimonials-grid'>
                        {testimonials.map((testimonial, idx) => (
                            <Grid item xs={12} sm={6} md={4} key={idx}>
                                <Card className='testimonial-card'>
                                    <CardContent>
                                        <Box className='rating-box'>
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <FaStar key={i} className='star-icon' />
                                            ))}
                                        </Box>
                                        <Typography className='testimonial-text'>
                                            "{testimonial.text}"
                                        </Typography>
                                        <Typography className='testimonial-author'>
                                            - {testimonial.name}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Blog Section */}
                <Box className='blog-section'>
                    <Box className='section-header'>
                        <Typography variant='h2' className='section-title'>
                            Latest From Our Blog
                        </Typography>
                        <Typography variant='body1' className='section-subtitle'>
                            Tips, trends, and stories about sarees
                        </Typography>
                    </Box>
                    
                    <Grid container spacing={3} className='blog-grid'>
                        {blogPosts.map((post) => (
                            <Grid item xs={12} sm={6} md={4} key={post.id}>
                                <Card className='blog-card'>
                                    <Box className='blog-image'>
                                        <img src={post.image} alt={post.title} />
                                        <Box className='blog-overlay'>
                                            <Button className='read-btn'>Read More</Button>
                                        </Box>
                                    </Box>
                                    <CardContent>
                                        <Typography className='blog-date'>
                                            {post.date}
                                        </Typography>
                                        <Typography variant='h6' className='blog-title'>
                                            {post.title}
                                        </Typography>
                                        <Typography className='blog-excerpt'>
                                            {post.excerpt}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Best Sellers Section */}
                {!loading && products.length > 0 && (
                    <Box className='bestsellers-section'>
                        <Box className='section-header'>
                            <Typography variant='h2' className='section-title'>
                                Best Sellers
                            </Typography>
                            <Typography variant='body1' className='section-subtitle'>
                                Our most loved and trusted collection
                            </Typography>
                        </Box>
                        
                        <Box className='bestsellers-grid'>
                            {products.slice(0, 8).map((product, idx) => (
                                <Box key={idx} className='bestseller-item'>
                                    {/* Add product card component here */}
                                </Box>
                            ))}
                        </Box>
                    </Box>
                )}

                {/* Newsletter Section */}
                <Box className='newsletter-section'>
                    <Box className='newsletter-content'>
                        <Typography variant='h3' className='newsletter-title'>
                            Join Our Exclusive Community
                        </Typography>
                        <Typography variant='body1' className='newsletter-text'>
                            Subscribe to get updates on new collections, special offers, and exclusive deals
                        </Typography>
                        <Box className='newsletter-form'>
                            <input type='email' placeholder='Enter your email' className='newsletter-input' />
                            <Button variant='contained' className='newsletter-btn'>
                                Subscribe
                            </Button>
                        </Box>
                    </Box>
                </Box>

            </Container>

            <CopyRight />
        </>
    )
}

export default HomePage

