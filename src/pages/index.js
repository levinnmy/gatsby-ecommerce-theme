import * as React from 'react';

import Container from '../components/Container';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';
import Quote from '../components/Quote';
import Title from '../components/Title';

import * as styles from './index.module.css';
import { Link } from 'gatsby';
import { toOptimizedImage } from '../helpers/general';

const IndexPage = () => {
  return (
    <Layout disablePaddingBottom>
      {/* Hero Container */}
      <Hero
        maxWidth={'600px'}
        image={'/banner1.png'}
        title={'Levina'}
        subtitle={'Fashion Design Student & Stylist'}
        ctaText={'View Portfolio'}
        ctaLink={'View Portfolio'}
        ctaTo={'/portfolio'}
      />

      {/* Introduction */}
      <div className={styles.messageContainer}>
        <Container>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', lineHeight: '1.8' }}>
            Welcome to my creative space. I'm Levina, a third-year Fashion Design student 
            at Asia University, exploring the intersection of style, culture, and self-expression.
          </p>
        </Container>
      </div>

      {/* About Preview */}
      <div className={styles.highlightContainer}>
        <Container size={'large'} fullMobile>
          <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <Title name={'About Me'} />
            <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1rem', lineHeight: '1.8' }}>
              From Surabaya, Indonesia, my journey into fashion began from a deep love for styling—mixing 
              and matching different pieces to create fresh looks that express personality and confidence. 
              Fashion, to me, is not just about clothing, but about storytelling through style.
            </p>
            <Link to={'/about'} style={{ 
              display: 'inline-block', 
              marginTop: '30px', 
              textDecoration: 'underline',
              fontWeight: '500'
            }}>
              Read More
            </Link>
          </div>
        </Container>
      </div>

      {/* Portfolio Preview */}
      <div className={styles.collectionContainer}>
        <Container size={'large'}>
          <Title name={'Portfolio'} subtitle={'Fashion Shows & Creative Works'} link={'/portfolio'} textLink={'view all'} />
          <div className={styles.socialContentGrid}>
            <img src={toOptimizedImage(`/social/socialMedia1.png`)} alt={'fashion work 1'} />
            <img src={toOptimizedImage(`/social/socialMedia2.png`)} alt={'fashion work 2'} />
            <img src={toOptimizedImage(`/social/socialMedia3.png`)} alt={'fashion work 3'} />
            <img src={toOptimizedImage(`/social/socialMedia4.png`)} alt={'fashion work 4'} />
          </div>
        </Container>
      </div>

      {/* Quote */}
      <Quote
        bgColor={'var(--standard-light-grey)'}
        title={'My Philosophy'}
        quote={
          '"Fashion is not just about clothing—it\'s about storytelling through style, bridging individuality and culture to create wearable art."'
        }
      />

      {/* Experience Highlight */}
      <div className={styles.sustainableContainer}>
        <Hero
          image={toOptimizedImage('/banner3.png')}
          title={'Fashion Shows'}
          subtitle={
            'Throughout my years at Asia University, I have participated in several fashion shows, exploring themes of modern minimalism and cultural fusion.'
          }
          ctaText={'See My Work'}
          ctaLink={'See My Work'}
          ctaTo={'/portfolio'}
          maxWidth={'660px'}
          ctaStyle={styles.ctaCustomButton}
        />
      </div>

      {/* Call to Action */}
      <div style={{ padding: '80px 20px', textAlign: 'center', background: '#f9f9f9' }}>
        <Container>
          <Title name={'Let\'s Connect'} subtitle={'Interested in collaborating or learning more about my work?'} />
          <Link to={'/support#contact'} style={{
            display: 'inline-block',
            padding: '15px 40px',
            background: '#000',
            color: '#fff',
            textDecoration: 'none',
            marginTop: '20px',
            fontWeight: '500'
          }}>
            Get in Touch
          </Link>
        </Container>
      </div>
    </Layout>
  );
};

export default IndexPage;
