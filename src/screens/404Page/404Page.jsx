import React from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../../components/MainComponent/MainComponent'
import { ROUTES } from '../../routes'

function PageNotFound() {
  return (
    <div
        style={{
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          background: 'var(--background-color)',
          padding: '60px 20px',
        }}
      >
        <p
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '15px',
            color: 'var(--secondary-color)',
            fontWeight: 500,
            marginBottom: '10px',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '42px',
            color: 'var(--dark-text)',
            margin: '0 0 14px',
          }}
        >
          This page stepped out for an appointment
        </h1>
        <p
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 300,
            fontSize: '17px',
            color: 'var(--muted-text)',
            maxWidth: '46ch',
            margin: '0 0 34px',
          }}
        >
          The page you're looking for doesn't exist, or may have moved. Let's get you back to booking.
        </p>
        <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            to={ROUTES.home}
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 500,
              fontSize: '16px',
              background: 'var(--dark-text)',
              color: '#fff',
              padding: '13px 28px',
              borderRadius: '30px',
              textDecoration: 'none',
            }}
          >
            Back to home
          </Link>
          <Link
            to={ROUTES.searchPage}
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 500,
              fontSize: '16px',
              color: 'var(--dark-text)',
              padding: '13px 28px',
              borderRadius: '30px',
              border: '1px solid var(--soft-pink)',
              textDecoration: 'none',
            }}
          >
            Find a salon
          </Link>
        </div>
      </div>
  )
}

export default PageNotFound