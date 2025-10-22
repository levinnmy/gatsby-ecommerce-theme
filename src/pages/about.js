import React from 'react';

import Container from '../components/Container';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';

import * as styles from './about.module.css';
import { toOptimizedImage } from '../helpers/general';

const AboutPage = (props) => {
  return (
    <Layout disablePaddingBottom>
      <div className={styles.root}>
        {/* Hero Container */}
        <Hero
          maxWidth={'900px'}
          image={'/about.png'}
          title={`Levina \n Fashion Design Student & Creative Stylist`}
        />

        <Container size={'large'} spacing={'min'}>
          <div className={styles.detailContainer}>
            <h2 style={{ marginBottom: '30px', fontSize: '2rem' }}>About Me</h2>
            
            <p>
              Hi, I'm Levina—a third-year Fashion Design student at Asia University, originally 
              from the vibrant city of Surabaya, Indonesia. My journey into the world of fashion 
              began not in the classroom, but in my closet, where I would spend hours experimenting 
              with different combinations of clothing, textures, colors, and patterns. For me, fashion 
              has always been more than just what you wear—it's a form of self-expression, a way to 
              tell your story without saying a word.
            </p>
            <br />
            <p>
              Growing up in Surabaya, I was constantly inspired by the rich cultural tapestry around 
              me—the traditional batik patterns, the bold colors of Indonesian textiles, and the way 
              people expressed their identity through their personal style. This early exposure to 
              diverse aesthetics shaped my creative vision and sparked my passion for styling. I believe 
              that fashion is not just about following trends; it's about curating looks that reflect 
              personality, confidence, and individuality.
            </p>
            <br />
            <p>
              When I enrolled at Asia University to study Fashion Design, I knew I wanted to deepen my 
              understanding of the technical side of fashion while staying true to my creative roots. 
              Throughout my years here, I've had the incredible opportunity to participate in several 
              fashion shows organized by the university. These experiences have allowed me to explore 
              themes that resonate deeply with me—modern minimalism, cultural fusion, and the art of 
              blending tradition with contemporary design.
            </p>
            <br />
            <p>
              Each fashion show has been a learning experience, pushing me to think critically about how 
              clothing can convey emotion, challenge norms, and celebrate diversity. Whether I'm working 
              on a collection inspired by Indonesian heritage or experimenting with sleek, modern silhouettes, 
              my goal is always the same: to create wearable art that tells a story and makes the wearer 
              feel empowered.
            </p>
          </div>
        </Container>

        <div className={styles.imageContainer}>
          <img alt={'levina fashion work'} src={toOptimizedImage('/about1.png')}></img>
        </div>

        <Container size={'large'} spacing={'min'}>
          <div className={styles.content}>
            <h3>My Design Philosophy</h3>
            <div>
              <p>
                For me, fashion design is about more than aesthetics—it's about intention. I approach 
                each project with the mindset of a storyteller, asking myself: What narrative am I trying 
                to convey? How can I bridge the gap between individuality and culture? How can I transform 
                raw ideas into something tangible and beautiful?
              </p>
              <br />
              <p>
                I'm particularly drawn to the challenge of combining various elements—mixing different 
                fabrics, playing with unexpected color palettes, and layering pieces to create depth and 
                dimension. Styling, for me, is like putting together a puzzle where every piece matters. 
                The right accessories, the perfect fit, the choice between bold and understated—all of 
                these decisions contribute to the final look.
              </p>
              <br />
              <p>
                As I continue my journey in fashion, I'm excited to keep pushing boundaries, learning from 
                other creatives, and refining my craft. My ultimate aspiration is to become a designer who 
                not only creates beautiful clothing but also uses fashion as a medium to celebrate diversity, 
                honor cultural heritage, and empower individuals to express their true selves.
              </p>
              <img alt={'levina at work'} src={toOptimizedImage('/about2.png')} style={{ marginTop: '30px' }}></img>
            </div>
            
            <h3 style={{ marginTop: '50px' }}>Looking Ahead</h3>
            <div>
              <p>
                As I look toward the future, I'm eager to explore more opportunities in fashion styling, 
                art direction, and visual aesthetics. I want to collaborate with like-minded creatives, 
                participate in more fashion shows, and eventually build a portfolio that reflects my 
                unique perspective on style and design.
              </p>
              <br />
              <p>
                Whether it's through a carefully curated photoshoot, a runway collection, or even everyday 
                styling, I'm committed to making fashion that's authentic, thoughtful, and inspiring. Thank 
                you for taking the time to learn more about me and my work. I'm always open to new 
                collaborations and creative conversations, so feel free to reach out!
              </p>
            </div>
          </div>
        </Container>

        <div className={styles.imageContainer}>
          <img alt={'fashion inspiration'} src={toOptimizedImage('/about3.png')}></img>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
