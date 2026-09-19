import { Box, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ROUTES } from '../../routes'
import Loader from '../../components/Loader/Loader';
import axiosClient from '../../axios-client';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

function BlogDetails() {
    const { slug } = useParams();
    const [loading, setLoading] = useState(true);
    const [blogDetails, setBlogDetails] = useState({});
    const location = useLocation();
    useEffect(() => {
        const fetchBlogDetails = async () => {
            try {
                const { data } = await axiosClient.get(`/getBlogBySlug/${slug}`);
                setBlogDetails(data.blog);
            } catch (error) {
                console.error('Error fetching blog details :', error);
            } finally {
                setLoading(false);
            }
        }
        fetchBlogDetails();
    }, [slug]);
    return (
        <Box className="blog_detail" sx={{ background: 'var(--background-color)', minHeight: '100vh', paddingBottom: '60px' }}>
            {loading || !blogDetails ? <Loader /> : (
                <Box className="container">
                    <Box className="blog_content">
                        <Typography
                            variant='h1'
                            sx={{ fontFamily: "'Playfair Display', serif !important", color: 'var(--dark-text)' }}
                        >
                            {blogDetails.title}
                        </Typography>
                        <Typography
                            variant='body1'
                            sx={{ fontFamily: "'Fredoka', sans-serif !important", color: 'var(--muted-text)' }}
                        >
                            {blogDetails.short_description}
                        </Typography>
                        <Box className="thumbnail" sx={{ borderRadius: '16px', overflow: 'hidden', mt: 3 }}>
                            <img src={`${process.env.REACT_APP_IMG_URL}/${blogDetails.thumbnail}`} alt={blogDetails.title} style={{ width: '100%', display: 'block' }} />
                        </Box>
                        <Box className="sections">
                            {JSON.parse(blogDetails.sections).map((singleSection, index) => (
                                <Box className="section" key={index} sx={{ mt: 4 }}>
                                    <Typography
                                        variant='h2'
                                        sx={{ fontFamily: "'Playfair Display', serif !important", color: 'var(--dark-text)' }}
                                    >
                                        {singleSection.heading}
                                    </Typography>
                                    <Typography
                                        variant='body1'
                                        sx={{ fontFamily: "'Fredoka', sans-serif !important", color: 'var(--dark-text)' }}
                                    >
                                        {singleSection.content}
                                    </Typography>
                                    {singleSection.image !== null && singleSection.image ? (
                                        <img
                                            src={`${process.env.REACT_APP_IMG_URL}/${singleSection.image}`}
                                            alt={singleSection.heading}
                                            style={{ borderRadius: '16px' }}
                                        />
                                    ) : ''}
                                </Box>
                            ))}
                        </Box>
                        <Box
                            className="blog_footer"
                            sx={{
                                background: '#fff',
                                border: '1px solid var(--soft-pink)',
                                borderRadius: '16px',
                                padding: '24px',
                            }}
                        >
                            <Typography
                                variant='body1'
                                sx={{ fontFamily: "'Fredoka', sans-serif !important", color: 'var(--dark-text)' }}
                            >
                                Not signed up to {process.env.REACT_APP_NAME} yet? Check out what the
                                {" "}<span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>world's #1 online booking platform</span>{" "}
                                can do for your business.
                            </Typography>
                            <Typography
                                variant='body1'
                                sx={{ fontFamily: "'Fredoka', sans-serif !important", color: 'var(--dark-text)' }}
                            >
                                Already signed up?
                                {" "}<Link to={ROUTES.loginSignup} style={{ color: 'var(--primary-color)', textDecoration: 'underline' }}>
                                    Log in
                                </Link>{" "}
                                to manage your appointment calendar, payments, and marketing all from one place.
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '8px', mt: 2 }}>
                                {JSON.parse(blogDetails.tags).map((singleTag, index) => (
                                    <span
                                        key={index}
                                        style={{
                                            textTransform: 'capitalize',
                                            fontFamily: "'Fredoka', sans-serif",
                                            fontSize: '13px',
                                            color: 'var(--secondary-color)',
                                            background: 'var(--soft-pink)',
                                            padding: '4px 12px',
                                            borderRadius: '999px',
                                        }}
                                    >
                                        #{singleTag}
                                    </span>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                    <Box className="blog_share">
                        <a className="share_icon"
                            href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                                `${window.location.origin}${location.pathname}`
                            )}&title=${blogDetails.title}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--dark-text)' }}
                        >
                            <LinkedInIcon />
                        </a>
                        <a className="share_icon"
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${window.location.origin}${location.pathname}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--dark-text)' }}
                        >
                            <FacebookIcon />
                        </a>
                        <a className="share_icon"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                                `${window.location.origin}${location.pathname}`
                            )}&text=${blogDetails.title}`}
                            style={{ color: 'var(--dark-text)' }}
                        >
                            <XIcon />
                        </a>
                    </Box>
                </Box>
            )}
        </Box>
    )
}

export default BlogDetails