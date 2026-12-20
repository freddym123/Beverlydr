import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import Review from './components/Review'
import Footer from './components/Footer'

function App() {
  const [showNav, setShowNav] = useState(false)

return (
    <div className="App who">
      <Header showNav={showNav} closeNav={()=>{setShowNav(false)}} openNav={()=>{setShowNav(true)}}/>
      <Hero/>
      <Section title="Why Choose Us" subtitle="Choosing a cleaner comes down to three things: fast service, convenient pickup and drop-off, and fair pricing. That's exactly what we provide.">
        <div className="reasonGrid">
          <div>
<h3>Fast Service</h3>
            <p>Nothing sits waiting: most items are finished quickly, and you get a collection date at the counter.</p>
          </div>
          <div>
<h3>Open Six Days a Week</h3>
            <p>Walk in Monday to Saturday, no appointment needed. Early drop-off from 8am and late collection until 6pm on weekdays.</p>
          </div>
          <div>
<h3>Locally Owned & Trusted</h3>
            <p>Proudly serving our community with personalized service and a commitment to quality.</p>
          </div>
        </div>
      </Section>

<Section id= "services" title="What we clean and repair" subtitle="From business suits and everyday clothing to household laundry and alterations, we handle a wide range of garments and fabrics. If you don't see your item listed, give us a call and we'll be happy to advise.">
        <div id="ServicesGrid">
          <div>
            <h3>Dry Cleaning</h3>
            <p>Suits, dresses, coats, knitwear, and all dry-clean-only garments, professionally cleaned, hand finished, and pressed.</p>
          </div>
          <div>
            <h3>Wash & Fold</h3>
            <p>Everyday laundry, bedding, and towels professionally washed, dried, and neatly folded for easy collection.</p>
          </div>
          <div>
            <h3>Alteration & Repairs</h3>
            <p>From hems to zip replacements, button repairs, all fittings are measured and pinned by our tailor.</p>
          </div>
          <div>
            <h3>Household Items</h3>
            <p>Duvets, curtains, cushions, table linen, sheets, and other delicate items cleaned with the specialist care they require.</p>
          </div>
        </div>
      </Section>

<Section id="find-us" title="Find us in Beverly Hills" subtitle="Visit us on Beverly Dr six days a week. No appointment is needed. Simply drop off your garments and we'll take care of the rest.">
        <div id="StoreInfoGrid">
          <div>
            <h3>The Store</h3>
            <p><a href="https://www.google.com/maps/dir/?api=1&destination=308+1%2F2+S+Beverly+Dr%2C+Beverly+Hills%2C+CA+90212" target="_blank" rel="noopener noreferrer">308 1/2 S Beverly Dr, Beverly Hills, CA 90212</a></p>

<p>Monday to Friday 7am to 6pm</p>
            <p>Saturday 8am to 5pm</p>
            <p>Sunday closed</p>
          </div>
          <div>
            <h3>Call the store</h3>
            <p><a href="tel:(310) 556-1121">(310) 556-1121</a>Answered during opening hours. Leave a message out of hours and we will call back first thing.</p>
          </div>
        </div>
        <button className="call-to-action " style={{ display: 'block', margin: '1rem 0' }}><a href="https://www.google.com/maps/dir/?api=1&destination=308+1%2F2+S+Beverly+Dr%2C+Beverly+Hills%2C+CA+90212" target="_blank" rel="noopener noreferrer">Visit the Store</a></button>
      </Section>

<Section id="reviews" title="What our customers say" >
        <div id="ReviewsGrid">
          <Review name="Emily D." rating={5} comment="Staff was very kind and quick turn around: good price as well especially in Beverly Hills! Got pants hemmed and they look great." source="yelp" />
          <Review name="David Rey S." source="yelp" rating={5} comment="I love this place. The two beautiful friendly ladies up front take such good care of their customers! I use them for all my alterations and the button pops. Great pressed shirts. They reduced the hours due to the pandemic so only open M-F for now. Please support tour local businesses!" />
          <Review name="Bruce S." rating={5} comment="Fantastic Cleaners. Quality and value, no missing shirts. Friendly people behind the counter. I highly recommend these guys." source="yelp" />
        </div>
      </Section>

<Footer/>

</div>
  )
}

export default App


