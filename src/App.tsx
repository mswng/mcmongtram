import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Videos from './components/Videos';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero /><About /><Videos /><Portfolio /><Services /><Gallery /><Testimonials /><Clients /><Contact />
      </main>
      <Footer />
    </>
  );
}
