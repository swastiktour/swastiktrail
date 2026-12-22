import { Link } from 'react-router-dom';
import SEO from '../SEO';
import { servicePages } from '../data/servicePages.js';
import { googleReviews, googleReviewsProfileUrl } from '../data/googleReviews.js';

const SITE_URL = `https://swastiktour.github.io${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
const publicAsset = (filename) => `${import.meta.env.BASE_URL}${filename}`;

const businessStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  '@id': `${SITE_URL}/#business`,
  name: 'Swastik Trail',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/logo.webp`,
  logo: `${SITE_URL}/logo.webp`,
  telephone: '+91-94561-03026',
  description:
    'Taxi service based in Joshimath, Uttarakhand, with local and outstation rides to Auli, Badrinath and nearby destinations.',
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Joshimath',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/swastiktrail',
    'https://www.facebook.com/swastiktrail/',
  ],
  areaServed: [
    'Joshimath',
    'Auli',
    'Badrinath',
    'Rishikesh',
    'Haridwar',
    'Govindghat',
    'Uttarakhand',
  ].map((name) => ({ '@type': 'Place', name })),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-94561-03026',
    contactType: 'reservations',
    availableLanguage: ['English', 'Hindi'],
  },
};

const websiteStructuredData = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Swastik Trail',
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#business` },
};

function SocialLinks() {
  return (
    <>
      <a
        className="cta-btn social-button instagram-button"
        href="https://www.instagram.com/swastiktrail"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Swastik Trail on Instagram"
      >
        <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
        Instagram
      </a>
      <a
        className="cta-btn social-button facebook-button"
        href="https://www.facebook.com/swastiktrail/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Swastik Trail on Facebook"
      >
        <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path d="M13.6 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5h1.7V4a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.7v8h3.4z" fill="#1877f2" />
        </svg>
        Facebook
      </a>
    </>
  );
}

function ActionIcon({ type }) {
  return (
    <svg className="cta-icon" viewBox="0 0 24 24" aria-hidden="true">
      {type === 'taxi' && (
        <>
          <rect x="9" y="2" width="6" height="3.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 11l1.7-4.5A2 2 0 017.6 5h8.8a2 2 0 011.9 1.5L20 11v6h-3v-2H7v2H4v-6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7.2 7h9.6l1.1 2.8H6.1L7.2 7z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="7.3" cy="13" r=".8" fill="currentColor" />
          <circle cx="16.7" cy="13" r=".8" fill="currentColor" />
        </>
      )}
      {type === 'phone' && (
        <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.56 1 1 0 01-.25 1z" fill="currentColor" />
      )}
      {type === 'whatsapp' && (
        <>
          <path d="M12 2a9.5 9.5 0 00-8.1 14.5L2.7 21l4.7-1.2A9.5 9.5 0 1012 2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8.2 7.3c-.3 0-.7.1-.9.5-.3.3-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.8 2.9 4.4 3.9 2.2.9 2.6.7 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.3-.1-.1-.3-.2-.7-.4l-1.8-.9c-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.4-.4-.4-.7-.4z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function Home() {
  const isAuthenticated =
    typeof window !== 'undefined' && window.localStorage.getItem('token') !== null;
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };
  const fleet = [
    { name: 'Dzire', seats: '4 Seats', details: 'Perfect for solo and couple travel', image: 'dzire.webp' },
    { name: 'Ertiga', seats: '6 Seats', details: 'Comfortable for family and group travel', image: 'ertiga.webp' }
  ];

  const reasons = [
    { title: 'Safe & Reliable', text: 'Trusted cab service for every journey with responsible driving and care.' },
    { title: '24/7 Pickup & Drop', text: 'On-time service for early morning and late-night travel needs.' },
    { title: 'Experienced Drivers', text: 'Skilled drivers familiar with mountain roads and local routes.' },
    { title: 'Well-Maintained Vehicles', text: 'Clean, comfortable, and regularly checked cars for every trip.' }
  ];

  const destinations = [
    { title: 'Haridwar', subtitle: 'Spiritual city and gateway to the Himalayas', image: 'haridwar.webp' },
    { title: 'Badrinath', subtitle: 'Sacred shrine and godly pilgrimage stop', image: 'badrinath.webp' },
    { title: 'Govindghat', subtitle: 'Base point for Himalayan journeys', image: 'govindghat.webp' },
    { title: 'Auli', subtitle: 'Panoramic snow-clad hill destination', image: 'auli.webp' },
    { title: 'Joshimath', subtitle: 'A scenic mountain town with spiritual charm', image: 'joshimath.webp' }
  ];

  const whatsappUrl = (message) =>
    `https://wa.me/919456103026?text=${encodeURIComponent(message)}`;

  const services = [
    {
      title: 'Taxi Services',
      subtitle: 'Safe and reliable journeys',
      description: 'One-way and round-trip taxi bookings for Uttarakhand destinations.',
      icon: 'taxi',
      message: 'Hello Swastik Trail, I want to enquire about taxi services.',
      action: 'Explore Taxi',
      link: '/booking',
    },
    {
      title: 'Homestays',
      subtitle: 'Comfortable mountain stays',
      description: 'Find a welcoming homestay for an authentic Uttarakhand experience.',
      icon: 'stay',
      message: 'Hello Swastik Trail, I want to enquire about a homestay.',
      action: 'Enquire on WhatsApp',
      external: true,
    },
    {
      title: 'Hotels',
      subtitle: 'Find your perfect stay',
      description: 'Get help choosing the right hotel for your trip and budget.',
      icon: 'hotel',
      message: 'Hello Swastik Trail, I want to enquire about hotel booking.',
      action: 'Enquire on WhatsApp',
      external: true,
    },
    {
      title: 'Tour Packages',
      subtitle: 'Explore Uttarakhand',
      description: 'Plan memorable tours, pilgrimages and Himalayan journeys.',
      icon: 'tour',
      message: 'Hello Swastik Trail, I want to enquire about Uttarakhand tour packages.',
      action: 'Enquire on WhatsApp',
      external: true,
    },
  ];

  const faqs = [
    {
      question: 'Can I book a taxi from Joshimath to Auli or Badrinath?',
      answer:
        'Yes. Select Joshimath and your destination in the booking form to view an estimated one-way or round-trip fare. Contact us to confirm vehicle availability and the final fare before travel.',
    },
    { question: 'Do you provide one-way and round-trip taxi services?', answer: 'Yes, we offer both one-way and round-trip bookings for popular routes and local travel.' },
    { question: 'Are your drivers experienced for hill routes?', answer: 'Yes, our drivers are experienced and familiar with Himalayan roads and mountain travel conditions.' },
    { question: 'Can I book for family or group travel?', answer: 'Yes, we provide comfortable options like Ertiga for family and group journeys.' },
    { question: 'Do you support WhatsApp bookings?', answer: 'Yes, you can contact us directly on WhatsApp for quick booking assistance.' }
  ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      businessStructuredData,
      websiteStructuredData,
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'PostalAddress',
        '@id': `${SITE_URL}/#address`,
        addressLocality: 'Joshimath',
        addressRegion: 'Uttarakhand',
        addressCountry: 'IN',
      },
    ],
  };

  return (
    <div className="home-page">
      <SEO
        title="Swastik Trail Taxi Service | Joshimath, Auli & Badrinath"
        description="Book a Joshimath taxi with Swastik Trail for Auli, Badrinath and nearby routes. Compare Dzire and Ertiga fare estimates, then call us to confirm."
        canonicalPath="/"
        structuredData={structuredData}
      />
      <header className="topbar container">
        <div className="brand-header">
          <img src={publicAsset('logo.webp')} alt="Swastik Trail" className="brand-logo" />
        </div>

        <nav className="main-nav">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#routes">Routes</a>
          <a href="#fleet">Fleet</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <h1>
              <span>Swastik Trail Taxi Service in Joshimath</span>
            </h1>
            <p>
              Book a Joshimath taxi with Swastik Trail for Auli, Badrinath and nearby Uttarakhand routes. Choose a Dzire or Ertiga, check your estimated fare and call us to confirm.
            </p>

            <div className="hero-actions">
              <a className="cta-btn primary" href="#routes"><ActionIcon type="taxi" />Explore Taxi</a>
              <a
                className="cta-btn secondary"
                href={whatsappUrl('Hello Swastik Trail, I want to explore homestay and hotel booking options.')}
                target="_blank"
                rel="noreferrer"
              >
                Explore Stays
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>24/7</strong>
                <span>Pickup & Drop</span>
              </div>
              <div>
                <strong>Local</strong>
                <span>Tour experts</span>
              </div>
              <div>
                <strong>Trusted</strong>
                <span>Family service</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="trip-badge">Popular route</div>
            <h2>Haridwar → Badrinath</h2>
            <div className="route-box">
              <div>
                <span>Departure</span>
                <strong>Haridwar</strong>
              </div>
              <div className="arrow">→</div>
              <div>
                <span>Destination</span>
                <strong>Badrinath</strong>
              </div>
            </div>
            <ul>
              <li>Comfortable hill drive</li>
              <li>Safe and reliable service</li>
              <li>Transparent and fair pricing</li>
            </ul>
          </div>
        </section>

        <section className="premium-services container" id="services">
          <div className="section-heading">
            <span>Our services</span>
            <h2>Everything you need for a perfect Uttarakhand journey</h2>
          </div>

          <div className="service-category-grid">
            {services.map((service) => (
              <article className="service-category-card" key={service.title}>
                <div className={`service-category-icon ${service.icon}`} aria-hidden="true">
                  {service.icon === 'taxi' && 'T'}
                  {service.icon === 'stay' && 'H'}
                  {service.icon === 'hotel' && 'H'}
                  {service.icon === 'tour' && 'P'}
                </div>
                <div>
                  <h3>{service.title}</h3>
                  <strong>{service.subtitle}</strong>
                  <p>{service.description}</p>
                </div>
                {service.external ? (
                  <a
                    className="service-category-action"
                    href={whatsappUrl(service.message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {service.action}
                  </a>
                ) : (
                  <Link className="service-category-action" to={service.link}>
                    {service.action}
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="destination-section container" id="joshimath-taxi">
          <div className="local-service-card">
            <div className="section-heading">
              <span>Local taxi service</span>
              <h2>Book your ride with Swastik Trail</h2>
            </div>
            <p>
              Need a reliable cab from Joshimath? Swastik Trail offers one-way and round-trip rides to Auli, Badrinath, Govindghat and Rishikesh. Check your route and estimated fare online, then call us to confirm availability and your final fare.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="cta-btn primary"><ActionIcon type="taxi" />Book Your Taxi</Link>
              <a className="cta-btn secondary" href="tel:+919456103026"><ActionIcon type="phone" />Call to Confirm</a>
            </div>
          </div>
        </section>

        <section className="popular container" id="routes">
          <div className="section-heading">
            <span>Taxi routes</span>
            <h2>Explore our dedicated taxi services</h2>
          </div>

          <div className="route-grid">
            {servicePages.map((route) => (
              <Link className="route-card route-card-link" key={route.path} to={`${route.path}/`}>
                <div className="route-city">
                  <span>{route.fromLabel}</span>
                  <span className="route-arrow">→</span>
                  <span>{route.toLabel}</span>
                </div>
                <strong>{route.cardLabel}</strong>
                <p>{route.cardDescription}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="fleet container" id="fleet">
          <div className="section-heading">
            <span>Our fleet</span>
            <h2>Comfortable vehicles for every trip</h2>
          </div>

          <div className="fleet-grid">
            {fleet.map((car) => (
              <div className="fleet-card" key={car.name}>
                <img src={publicAsset(car.image)} alt={car.name} className="car-icon" loading="lazy" decoding="async" />
                <h3>{car.name}</h3>
                <p className="seats">{car.seats}</p>
                <p>{car.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="why-us container" id="about">
          <div className="section-heading">
            <span>Why choose us</span>
            <h2>Built for safe, dependable travel</h2>
          </div>

          <div className="feature-grid">
            {reasons.map((item) => (
              <div className="feature-card" key={item.title}>
                <div className="feature-icon">✓</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="destination-section container">
          <div className="section-heading">
            <span>Top destinations</span>
            <h2>Explore the beauty of Uttarakhand</h2>
          </div>

          <div className="destination-grid">
            {destinations.map((place) => (
              <div className="destination-card" key={place.title}>
                <div className="destination-image">
                  <img src={publicAsset(place.image)} alt={place.title} className="destination-icon" loading="lazy" decoding="async" />
                </div>
                <div className="destination-text">
                  <h3>{place.title}</h3>
                  <p>{place.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews container" id="reviews">
          <div className="section-heading">
            <span>Google reviews</span>
            <h2>Feedback from our customers</h2>
          </div>

          <div className="review-grid">
            {googleReviews.map((review) => (
              <div className="review-card" key={review.name}>
                <div className="stars" aria-label={`${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}
                </div>
                <p>“{review.text}”</p>
                <strong>{review.name}</strong>
                <span>Google review</span>
              </div>
            ))}
          </div>
          <a
            className="cta-btn secondary"
            href={googleReviewsProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View all reviews on Google
          </a>
        </section>

        <section className="faq container" id="faq">
          <div className="section-heading">
            <span>FAQ</span>
            <h2>Frequently asked questions</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq) => (
              <div className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact container" id="contact">
          <div className="contact-box">
            <div>
              <span>Plan your Uttarakhand journey</span>
              <h2>Book your taxi, stay or tour with Swastik Trail</h2>
            </div>

            <div className="contact-actions">
              <Link to="/booking" className="cta-btn secondary"><ActionIcon type="taxi" />Explore Taxi</Link>
              <a className="cta-btn call-now" href="tel:+919456103026"><ActionIcon type="phone" />Call Now</a>
              <a
                className="cta-btn whatsapp"
                href={whatsappUrl('Hello Swastik Trail, I want to book an experience in Uttarakhand.')}
                target="_blank"
                rel="noreferrer"
              >
                <ActionIcon type="whatsapp" />WhatsApp Booking
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-inner">
          <div>
            <div className="logo-title footer-brand">Swastik Trail</div>
            <p>Your Journey, Our Responsibility.</p>
          </div>

          <div>
            <h3>Quick links</h3>
            <ul>
              <li><a href="#routes">Popular Routes</a></li>
              <li><a href="#fleet">Fleet</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul>
              <li>Swastik Trail, Joshimath, Uttarakhand</li>
              <li><a href="tel:+919456103026">+91 94561 03026</a></li>
              <li><a href="mailto:chauhanshailesh906@gmail.com">chauhanshailesh906@gmail.com</a></li>
              <li><Link to="/travel-guides/">Travel guides</Link></li>
              <li className="footer-social-links"><SocialLinks /></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
