import { Box, Container, Grid, Typography, Button, TextField, Link } from '@mui/material'
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa'
import './CopyRight.css'

const CopyRight = (props) => {
    return (
        <Box className='footer'>
            <Container maxWidth='xl'>
                {/* Footer Content */}
                <Grid container spacing={5} className='footer-content'>
                    {/* About Section */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography variant='h6' className='footer-title'>
                            About WYNA
                        </Typography>
                        <Typography variant='body2' className='footer-text'>
                            Discover authentic, handwoven sarees that celebrate tradition and elegance. 
                            WYNA brings you the finest sarees from across India.
                        </Typography>
                    </Grid>

                    {/* Quick Links */}
                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant='h6' className='footer-title'>
                            Quick Links
                        </Typography>
                        <Box className='footer-links'>
                            <Link href='#' className='footer-link'>Shop All</Link>
                            <Link href='#' className='footer-link'>Collections</Link>
                            <Link href='#' className='footer-link'>New Arrivals</Link>
                            <Link href='#' className='footer-link'>Best Sellers</Link>
                            <Link href='#' className='footer-link'>Contact Us</Link>
                        </Box>
                    </Grid>

                    {/* Customer Care */}
                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant='h6' className='footer-title'>
                            Customer Care
                        </Typography>
                        <Box className='footer-links'>
                            <Link href='#' className='footer-link'>Shipping Info</Link>
                            <Link href='#' className='footer-link'>Returns & Exchange</Link>
                            <Link href='#' className='footer-link'>FAQs</Link>
                            <Link href='#' className='footer-link'>Size Guide</Link>
                            <Link href='#' className='footer-link'>Care Instructions</Link>
                        </Box>
                    </Grid>

                    {/* Newsletter */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography variant='h6' className='footer-title'>
                            Newsletter
                        </Typography>
                        <Typography variant='body2' className='footer-text' style={{ marginBottom: '15px' }}>
                            Subscribe for exclusive offers and new collections
                        </Typography>
                        <Box className='footer-subscribe'>
                            <TextField
                                size='small'
                                placeholder='Enter email'
                                variant='outlined'
                                className='footer-input'
                                fullWidth
                            />
                            <Button className='footer-subscribe-btn'>
                                Subscribe
                            </Button>
                        </Box>
                    </Grid>
                </Grid>

                {/* Social Links & Bottom */}
                <Box className='footer-bottom'>
                    <Box className='social-links'>
                        <Typography variant='body2' style={{ marginRight: '20px' }}>
                            Follow Us
                        </Typography>
                        <Link href='#' className='social-icon'>
                            <FaFacebook />
                        </Link>
                        <Link href='#' className='social-icon'>
                            <FaInstagram />
                        </Link>
                        <Link href='#' className='social-icon'>
                            <FaTwitter />
                        </Link>
                        <Link href='#' className='social-icon'>
                            <FaPinterest />
                        </Link>
                    </Box>

                    <Typography variant='body2' className='footer-copyright'>
                        © {new Date().getFullYear()} WYNA. All Rights Reserved. | 
                        <Link href='#' className='footer-policy-link'>Privacy Policy</Link> | 
                        <Link href='#' className='footer-policy-link'>Terms & Conditions</Link>
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}

export default CopyRight
