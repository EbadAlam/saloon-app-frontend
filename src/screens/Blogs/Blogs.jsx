import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ROUTES } from "../../routes";
import Pagination from '@mui/material/Pagination';
import WordLimitedText from '../../components/WordLimitedText/WordLimitedText';
import Loader from '../../components/Loader/Loader';
import axiosClient from '../../axios-client';

function Blogs() {
  const tags = ['All Topics', 'Meet the Partners', `${process.env.REACT_APP_NAME} Features`, `${process.env.REACT_APP_NAME} News`, 'Business Tips'];
  const [selectedTag, setSelectedTag] = useState('All Topics');
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
  });
  const handlePageChange = (e, page) => {
    fetchBlogs(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const fetchBlogs = async (page = 1) => {
    try {
      const { data } = await axiosClient.get(`/getBlogs?page=${page}`);
      setBlogs(data.blogs.data);
      setPagination({
        current_page: data.blogs.current_page,
        last_page: data.blogs.last_page,
        total: data.blogs.total,
      });
    } catch (error) {
      console.error('error fetching blogs', error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchBlogs();
  }, [])
  const filteredBlogs = blogs.filter(blog => {
    if (blog.status !== 'published') return false;

    if (selectedTag === 'All Topics') return true;

    let blogTags = [];
    try {
      blogTags = typeof blog.tags === "string" ? JSON.parse(blog.tags) : blog.tags || [];
    } catch (e) {
      console.error("Invalid tags format:", blog.tags);
    }

    return blogTags.some(tag => tag.trim().toLowerCase() === selectedTag.toLowerCase());
  });
  return (
    <Box className="blogs_main" sx={{ background: 'var(--background-color)', minHeight: '100vh', paddingBottom: '60px' }}>
      <Box className="container p-t-100">
        <Typography
          variant='h1'
          textAlign='center'
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            color: 'var(--dark-text)',
            fontSize: { xs: '34px', md: '52px' },
          }}
        >
          Latest news on {process.env.REACT_APP_NAME}
        </Typography>

        <Box className="categories m-t-20" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
          {tags.map((singleTag) => (
            <Box
              key={singleTag}
              className={`category ${selectedTag == singleTag ? 'active' : ''}`}
              onClick={() => setSelectedTag(singleTag)}
              sx={{
                padding: '8px 18px',
                borderRadius: '20px',
                border: '1px solid var(--soft-pink)',
                cursor: 'pointer',
                background: selectedTag == singleTag ? 'var(--primary-color)' : '#fff',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: selectedTag == singleTag ? 'var(--primary-color)' : 'rgba(212, 163, 115, 0.1)',
                },
              }}
            >
              <Typography
                variant='h4'
                textAlign='center'
                sx={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: '15px',
                  fontWeight: 500,
                  color: selectedTag == singleTag ? '#fff' : 'var(--dark-text)',
                }}
              >
                {singleTag}
              </Typography>
            </Box>
          ))}
        </Box>

        {loading ? <Loader /> : (
          <Box className={`blogs m-t-20 flexStart`}>
            {filteredBlogs && filteredBlogs.length > 0 ? (
              filteredBlogs.filter(blog => blog.status == 'published').map((singleBlog) => (
                <Link
                  key={singleBlog.id || singleBlog.slug}
                  className="blog"
                  to={ROUTES.getBlogPage(singleBlog.slug)}
                  style={{ textDecoration: 'none' }}
                >
                  <Box
                    sx={{
                      background: '#fff',
                      borderRadius: '16px',
                      border: '1px solid var(--soft-pink)',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      height: '100%',
                      '&:hover': {
                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Box className="blog_img" sx={{ overflow: 'hidden' }}>
                      <img src={`${process.env.REACT_APP_IMG_URL}/${singleBlog.thumbnail}`} alt="" style={{ width: '100%', display: 'block' }} />
                    </Box>
                    <Box className="blog_content" sx={{ padding: '18px' }}>
                      <Typography
                        variant='h5'
                        sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: '13px', color: 'var(--secondary-color)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}
                      >
                        {singleBlog.category}
                      </Typography>
                      <Typography
                        variant='h3'
                        sx={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', color: 'var(--dark-text)', mt: '4px' }}
                      >
                        {singleBlog.title}
                      </Typography>
                      <Box sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: '15px', color: 'var(--muted-text)', mt: '6px' }}>
                        <WordLimitedText
                          text={singleBlog.short_description}
                          wordLimit={30}
                        />
                      </Box>
                      <Typography
                        variant='h4'
                        sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: '13px', color: 'var(--muted-text)', mt: '10px' }}
                      >
                        By {process.env.REACT_APP_NAME} on {" "}
                        {new Date(singleBlog.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric"
                        })}
                      </Typography>
                    </Box>
                  </Box>
                </Link>
              ))
            ) : (
              <Typography
                variant='h4'
                sx={{ fontFamily: "'Fredoka', sans-serif", color: 'var(--muted-text)', textAlign: 'center', width: '100%' }}
              >
                No Blogs
              </Typography>
            )}

          </Box>
        )}
        <Box
          className='blogs_pagination'
          sx={{
            '& .MuiPaginationItem-root': {
              fontFamily: "'Fredoka', sans-serif",
              color: 'var(--dark-text)',
            },
            '& .MuiPaginationItem-root.Mui-selected': {
              background: 'var(--primary-color) !important',
              color: '#fff',
            },
          }}
        >
          <Pagination
            count={pagination.last_page}
            page={pagination.current_page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      </Box>
    </Box>
  )
}

export default Blogs