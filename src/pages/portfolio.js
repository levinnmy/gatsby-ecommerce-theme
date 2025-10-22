import React from 'react';

import Container from '../components/Container';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';
import Gallery from '../components/Gallery';
import Title from '../components/Title';

import * as styles from './about.module.css';
import { toOptimizedImage } from '../helpers/general';

const PortfolioPage = () => {
  const fashionShowImages = [
    { image: '/products/woman1.jpeg', alt: 'Fashion Show 1' },
    { image: '/products/woman2.jpeg', alt: 'Fashion Show 2' },
    { image: '/products/woman3.jpeg', alt: 'Fashion Show 3' },
    { image: '/products/woman4.jpeg', alt: 'Fashion Show 4' },
    { image: '/products/woman5.jpeg', alt: 'Fashion Show 5' },
    { image: '/products/woman6.jpeg', alt: 'Fashion Show 6' },
  ];

  const stylingWork = [
    { image: '/social/socialMedia1.png', alt: 'Styling Work 1' },
    { image: '/social/socialMedia2.png', alt: 'Styling Work 2' },
    { image: '/social/socialMedia3.png', alt: 'Styling Work 3' },
    { image: '/social/socialMedia4.png', alt: 'Styling Work 4' },
  ];

  return (
    <Layout disablePaddingBottom>
      <div className={styles.root}>
        <Hero
          maxWidth={'900px'}
          image={'/banner2.png'}
          title={'Portfolio'}
          subtitle={'A Collection of My Fashion Work & Creative Projects'}
        />

        <Container size={'large'} spacing={'min'}>
          <div style={{ padding: '60px 0' }}>
            <Title name={'Fashion Shows'} />
            <p style={{ marginBottom: '40px', fontSize: '1.1rem', lineHeight: '1.8' }}>
              Throughout my time at Asia University, I've had the privilege of participating in 
              several fashion shows. Each show has been an opportunity to explore different themes, 
              experiment with design concepts, and bring creative visions to life on the runway.
            </p>
            <Gallery images={fashionShowImages} />
          </div>
        </Container>

        <Container size={'large'} spacing={'min'}>
          <div style={{ padding: '60px 0' }}>
            <Title name={'Styling & Creative Work'} />
            <p style={{ marginBottom: '40px', fontSize: '1.1rem', lineHeight: '1.8' }}>
              Beyond fashion shows, I love working on styling projects that allow me to experiment 
              with different aesthetics, color combinations, and visual storytelling. Here are some 
              of my favorite styling works.
            </p>
            <Gallery images={stylingWork} />
          </div>
        </Container>

        <Container size={'large'} spacing={'min'}>
          <div style={{ padding: '60px 0', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Interested in Collaborating?</h3>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '700px', margin: '0 auto 30px' }}>
              I'm always excited to connect with fellow creatives, participate in fashion projects, 
              and explore new opportunities in the world of fashion and styling. Let's create 
              something beautiful together!
            </p>
            <a 
              href="/support#contact" 
              style={{
                display: 'inline-block',
                padding: '15px 40px',
                background: '#000',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: '500'
              }}
            >
              Get in Touch
            </a>
          </div>
        </Container>
      </div>
    </Layout>
  );
};

export default PortfolioPage;
