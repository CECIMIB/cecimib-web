import React, { useEffect, lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeNews from './components/HomeNews';
import HomeArticles from './components/HomeArticles';
import Services from './components/Services';
import About from './components/About';
import Researchers from './components/Researchers';
import Publications from './components/Publications';
import Footer from './components/Footer';
import ResearchGroup from './components/ResearchGroup';
import News from './components/News';
import Courses from './components/Courses';
import CourseDetails from './components/CourseDetails';
import Repositories from './components/Repositories';
import NewsDetails from './components/NewsDetails';
import AllNews from './components/AllNews';
import Articles from './components/Articles';
import TermsOfUse from './components/TermsOfUse';
import OpenScience from './components/OpenScience';
import ContactPage from './components/ContactPage';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

const ResearcherDetails = lazy(() => import('./components/ResearcherDetails'));

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle hash scrolling or path scrolling
    const path = location.pathname.substring(1); // remove leading slash
    const targetId = path || (location.state && location.state.targetId);

    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        // Short timeout to ensure render
        setTimeout(() => {
          // Adjust scroll position to account for fixed navbar
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Services />
      <About />
      <Researchers />
      <Publications />
      <HomeArticles />
      <HomeNews />
      <Repositories />
      <ResearchGroup />
      <Courses />
    </>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Home />} />
            <Route path="/about" element={<Home />} />
            <Route path="/researchers" element={<Home />} />
            <Route path="/repositories" element={<Home />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/group" element={<Home />} />
            <Route path="/collaborators" element={<Home />} />
            <Route path="/courses" element={<Home />} />
            <Route path="/publications" element={<News />} />
            <Route path="/all-news" element={<AllNews />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/news/:id" element={<NewsDetails />} />
            <Route path="/course-details" element={<CourseDetails />} />
            <Route
              path="/researcher/:id"
              element={
                <Suspense fallback={<div className="container section" style={{ minHeight: '60vh' }} />}>
                  <ResearcherDetails />
                </Suspense>
              }
            />
            <Route path="/terminos" element={<TermsOfUse />} />
            <Route path="/licencias" element={<OpenScience />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
