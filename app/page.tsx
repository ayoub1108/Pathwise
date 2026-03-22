// app/page.js
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section style={{
        width: '100%',
        paddingTop: '170px',
        paddingBottom: '120px',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, #0f1a0f 0%, #0b0f0f 70%)'
      }}>
        <p style={{
          color: '#b2ff51',
          letterSpacing: '2px',
          fontSize: '12px',
          marginBottom: '20px'
        }}>CAREER CONNECTIONS PLATFORM</p>

        <h1 style={{
          fontSize: '70px',
          fontWeight: '800',
          lineHeight: '1.1'
        }}>
          Find your <span style={{ color: '#c6ff4a' }}>path</span>,<br />
          shape your future
        </h1>

        <p style={{
          marginTop: '20px',
          color: '#9ba3a3',
          fontSize: '17px'
        }}>
          Connecting ambitious students with forward–thinking employers.<br />
          Real opportunities, real growth.
        </p>

        <div style={{
          marginTop: '40px',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px'
        }}>
          <button style={{
            padding: '14px 28px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            background: '#c6ff4a',
            color: 'black'
          }}>Start Your Journey →</button>
          
          <button style={{
            padding: '14px 28px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            background: '#0f0f0f',
            border: '1px solid #333',
            color: 'white'
          }}>Browse Opportunities</button>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '0 20px 60px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: '700',
          marginBottom: '16px',
          color: '#c6ff4a'
        }}>
          Watch Our Story
        </h2>
        <p style={{
          fontSize: '18px',
          color: '#9ba3a3',
          marginBottom: '40px',
          maxWidth: '700px',
          margin: '0 auto 40px'
        }}>
          Discover how Pathwise is transforming the way students find their dream careers.
        </p>
        
        <div style={{
          position: 'relative',
          paddingBottom: '56.25%', // 16:9 aspect ratio
          height: 0,
          overflow: 'hidden',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          border: '1px solid #1b1b1b'
        }}>
          <iframe
            src="https://www.youtube.com/embed/ELcefjAtk-k?autoplay=0&rel=0&modestbranding=1"
            title="Pathwise Introduction"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              borderRadius: '16px'
            }}
          />
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={{
        width: '100%',
        padding: '50px 0',
        display: 'flex',
        justifyContent: 'center',
        gap: '90px',
        color: '#c6ff4a',
        fontSize: '35px',
        textAlign: 'center'
      }}>
        <div>
          <h2>4.2k+</h2>
          <p style={{ fontSize: '14px', color: '#9ba3a3' }}>Active Students</p>
        </div>
        <div>
          <h2>890+</h2>
          <p style={{ fontSize: '14px', color: '#9ba3a3' }}>Open Positions</p>
        </div>
        <div>
          <h2>340+</h2>
          <p style={{ fontSize: '14px', color: '#9ba3a3' }}>Partner Companies</p>
        </div>
        <div>
          <h2>12k+</h2>
          <p style={{ fontSize: '14px', color: '#9ba3a3' }}>Placements Made</p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        padding: '40px 50px 100px'
      }}>
        <div style={{
          background: '#111',
          padding: '30px',
          width: '300px',
          borderRadius: '16px',
          border: '1px solid #1b1b1b'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            marginBottom: '10px'
          }}>Smart Matching</h3>
          <p style={{
            color: '#9ba3a3',
            fontSize: '14px'
          }}>
            Our algorithm aligns your skills, interests, and academic background with roles that actually fit.
          </p>
        </div>

        <div style={{
          background: '#111',
          padding: '30px',
          width: '300px',
          borderRadius: '16px',
          border: '1px solid #1b1b1b'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            marginBottom: '10px'
          }}>Application Tracking</h3>
          <p style={{
            color: '#9ba3a3',
            fontSize: '14px'
          }}>
            Manage all your applications in one place with a clear pipeline.
          </p>
        </div>

        <div style={{
          background: '#111',
          padding: '30px',
          width: '300px',
          borderRadius: '16px',
          border: '1px solid #1b1b1b'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            marginBottom: '10px'
          }}>Verified Employers</h3>
          <p style={{
            color: '#9ba3a3',
            fontSize: '14px'
          }}>
            Every company is verified. No scams, no ghost listings—only real opportunities.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}