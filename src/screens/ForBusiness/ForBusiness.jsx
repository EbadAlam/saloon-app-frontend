import { Box, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes';
import './ForBusinessPage.scss';

const features = [
  {
    label: 'One calendar, whole team',
    description: 'Every stylist and room in a single view, so double-bookings stop happening and your front desk stops juggling a paper diary.',
  },
  {
    label: 'Clients who keep coming back',
    description: 'Automatic reminders cut no-shows, and booking history lets you personalise every visit without having to remember it yourself.',
  },
  {
    label: 'Get paid without the chasing',
    description: 'Take deposits and full payments online, before the client walks in, so cancellations stop costing you a chair.',
  },
  {
    label: 'A storefront that finds clients',
    description: 'Your business shows up in search the moment you go live. No separate marketing spend required to get your first booking.',
  },
];

const stats = [
  { number: '150,000+', label: 'Partner businesses' },
  { number: '110+', label: 'Countries' },
  { number: '350,000+', label: 'Stylists & professionals' },
  { number: '50,000+', label: 'Monthly bookings' },
];

function ForBusiness() {
  return (
    <Box className="forBusinessPage">
      <Box className="fb-hero">
        <Box className="fb-container fb-hero-grid">
          <Box className="fb-hero-copy">
            <span className="fb-eyebrow">For salon & spa owners</span>
            <Typography component="h1">
              Run the business side without living on the phone
            </Typography>
            <p className="fb-lede">
              {process.env.REACT_APP_NAME} handles scheduling, reminders, and payments, so your day is spent with clients, not chasing bookings.
            </p>
            <Box className="fb-hero-actions">
              <Link to={ROUTES.ownerLogin} className="fb-primary-btn">
                Get started now
              </Link>
              <button className="fb-secondary-link" type="button">
                Watch an overview
              </button>
            </Box>
          </Box>
          <Box className="fb-hero-visual">
            <img src={`${process.env.REACT_APP_BASE_URL}/for_business_page_img.png`} alt="Your team's booking calendar" />
            <Box className="fb-callout fb-callout-1">Whole team, one view</Box>
            <Box className="fb-callout fb-callout-2">Clients book themselves in</Box>
          </Box>
        </Box>
      </Box>

      <Box className="fb-features">
        <Box className="fb-container">
          <Box className="fb-features-head">
            <Typography component="h2">
              Everything your front desk used to do
            </Typography>
            <Typography component="p">
              Not a bigger to-do list, a shorter one. Here's what moves off your plate.
            </Typography>
          </Box>
          {features.map((feature) => (
            <Box className="fb-feature-row" key={feature.label}>
              <Box className="fb-feature-label">{feature.label}</Box>
              <Box className="fb-feature-desc">{feature.description}</Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className="fb-quote-section">
        <Box className="fb-container">
          <Typography className="fb-quote-mark">"</Typography>
          <blockquote>
            We used to lose an hour a day just confirming appointments over the phone. Now clients book themselves, and no-shows have basically disappeared.
          </blockquote>
          <Box className="fb-quote-attribution">
            <strong>Salon owner</strong> — testimonial pending, replace before launch
          </Box>
        </Box>
      </Box>

      <Box className="fb-stats">
        <Box className="fb-container fb-stats-row">
          {stats.map((stat) => (
            <Box className="fb-stat" key={stat.label}>
              <span className="fb-stat-number">{stat.number}</span>
              <span className="fb-stat-label">{stat.label}</span>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className="fb-close">
        <Box className="fb-container">
          <Typography component="h2">Ready to fill your calendar?</Typography>
          <Link to={ROUTES.ownerLogin} className="fb-primary-btn">
            Get started now
          </Link>
          <Link to={ROUTES.pricing} className="fb-close-link">
            View pricing
          </Link>
        </Box>
      </Box>
    </Box>
  )
}

export default ForBusiness