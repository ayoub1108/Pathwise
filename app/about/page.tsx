import Link from 'next/link'

export default function AboutPage() {
  const developers = [
    {
      name: 'Omar daaboussi ',
      role: 'Full Stack Developer',
      bio: 'Passionate about building innovative solutions that connect people with opportunities. Creator of Pathwise.',
      avatar: '/iwwi.png',
      github: 'https://github.com/ayoubrabhi',
      linkedin: 'https://linkedin.com/in/ayoubrabhi',
      website: 'https://ayoubrabhi.dev'
    }
  ]

  return (
    <div style={{
      background: '#0b0f0f',
      minHeight: '100vh',
      color: 'white',
      paddingTop: '80px'
    }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #111 0%, #0a0e0e 100%)',
        borderBottom: '1px solid #1b1b1b',
        padding: '60px 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '56px',
            fontWeight: '800',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #c6ff4a 0%, #a0d834 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            About Pathwise
          </h1>
          <p style={{
            fontSize: '20px',
            color: '#9ba3a3',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Bridging the gap between talent and opportunity through intelligent matching and seamless application experiences.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        <div>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'rgba(198, 255, 74, 0.1)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px'
          }}>
            <span style={{ fontSize: '32px' }}>🎯</span>
          </div>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '20px',
            color: '#c6ff4a'
          }}>
            Our Mission
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#e0e0e0',
            lineHeight: '1.8',
            marginBottom: '24px'
          }}>
            Pathwise was born from a simple idea: job searching should be intuitive, transparent, and rewarding. 
            We&apos;re building a platform where students and professionals can discover opportunities that truly 
            align with their skills and aspirations, while employers can find the talent they need efficiently.
          </p>
          <p style={{
            fontSize: '16px',
            color: '#9ba3a3',
            lineHeight: '1.6'
          }}>
            With intelligent matching, real-time application tracking, and verified employers, we&apos;re making 
            the job search process less stressful and more successful for everyone.
          </p>
        </div>
        <div style={{
          background: '#111',
          borderRadius: '16px',
          padding: '40px',
          border: '1px solid #1b1b1b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: '#0f0f0f',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '24px' }}>✨</span>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>10,000+</div>
              <div style={{ color: '#9ba3a3', fontSize: '14px' }}>Active Users</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: '#0f0f0f',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '24px' }}>💼</span>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>1,200+</div>
              <div style={{ color: '#9ba3a3', fontSize: '14px' }}>Jobs Posted</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: '#0f0f0f',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '24px' }}>🏢</span>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>450+</div>
              <div style={{ color: '#9ba3a3', fontSize: '14px' }}>Partner Companies</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{
        background: '#111',
        borderTop: '1px solid #1b1b1b',
        borderBottom: '1px solid #1b1b1b',
        padding: '80px 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '36px',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '60px',
            color: '#c6ff4a'
          }}>
            Why Choose Pathwise?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            <div style={{
              background: '#0b0f0f',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid #1b1b1b'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>🤖</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Smart Matching</h3>
              <p style={{ color: '#9ba3a3', lineHeight: '1.6' }}>
                Our algorithm analyzes your skills, experience, and preferences to recommend jobs that truly fit your profile.
              </p>
            </div>

            <div style={{
              background: '#0b0f0f',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid #1b1b1b'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>📊</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Application Tracking</h3>
              <p style={{ color: '#9ba3a3', lineHeight: '1.6' }}>
                Keep track of all your applications in one place. Know exactly where you stand with each opportunity.
              </p>
            </div>

            <div style={{
              background: '#0b0f0f',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid #1b1b1b'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>✅</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Verified Employers</h3>
              <p style={{ color: '#9ba3a3', lineHeight: '1.6' }}>
                Every company on Pathwise is verified. No scams, no ghost listings—only real opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Section */}
      <div style={{
        padding: '80px 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '36px',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '60px',
            color: '#c6ff4a'
          }}>
            Meet the Developer
          </h2>
          <div style={{
            display: 'flex',
            justifyContent: 'center'
          }}>
            {developers.map((dev, index) => (
              <div key={index} style={{
                background: '#111',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid #1b1b1b',
                maxWidth: '400px',
                width: '100%'
              }}>
                {/* Avatar */}
                <div style={{
                  width: '100%',
                  height: '300px',
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  {dev.avatar ? (
                    <img 
                      src={dev.avatar}
                      alt={dev.name}
                      style={{
                        width: '250px',
                        height: '250px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '4px solid #c6ff4a'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '150px',
                      height: '150px',
                      borderRadius: '50%',
                      background: '#c6ff4a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '64px',
                      color: 'black'
                    }}>
                      {dev.name.charAt(0)}
                    </div>
                  )}
                </div>
                
                {/* Info */}
                <div style={{ padding: '24px', textAlign: 'center' }}>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    marginBottom: '8px',
                    color: 'white'
                  }}>
                    {dev.name}
                  </h3>
                  <p style={{
                    color: '#c6ff4a',
                    fontSize: '14px',
                    marginBottom: '16px'
                  }}>
                    {dev.role}
                  </p>
                  <p style={{
                    color: '#9ba3a3',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    marginBottom: '24px'
                  }}>
                    {dev.bio}
                  </p>
                  
                  {/* Social Links - No hover effects */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '16px'
                  }}>
                    {dev.github && (
                      <a 
                        href={dev.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: '#0f0f0f',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#9ba3a3',
                          textDecoration: 'none',
                          fontSize: '20px'
                        }}
                      >
                        GitHub
                      </a>
                    )}
                    {dev.linkedin && (
                      <a 
                        href={dev.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: '#0f0f0f',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#9ba3a3',
                          textDecoration: 'none',
                          fontSize: '20px'
                        }}
                      >
                        LinkedIn
                      </a>
                    )}
                    {dev.website && (
                      <a 
                        href={dev.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: '#0f0f0f',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#9ba3a3',
                          textDecoration: 'none',
                          fontSize: '20px'
                        }}
                      >
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        background: '#111',
        borderTop: '1px solid #1b1b1b',
        padding: '60px 0',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '20px',
            color: '#c6ff4a'
          }}>
            Ready to start your journey?
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#9ba3a3',
            marginBottom: '32px',
            lineHeight: '1.6'
          }}>
            Join thousands of professionals who have found their dream jobs through Pathwise.
          </p>
          <Link href="/job">
            <button style={{
              padding: '14px 32px',
              background: '#c6ff4a',
              color: 'black',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Explore Jobs
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}