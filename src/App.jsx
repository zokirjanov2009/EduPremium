// App.jsx
import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/homeForm/Home";
import Footer from "./components/Footer";
import NotFound from "./components/notFoundForm/NotFound";
import About from "./components/aboutForm/About";
import AboutDetails from "./components/aboutForm/AboutDetails";
import Pricing from "./components/pricingForm/Pricing";
import Register from "./components/registerForms/Register";
import Login from "./components/registerForms/Login";
import Course from "./components/courseForm/Course";
import Mentors from "./components/mentorsForm/Mentors";
import MentorApplication from "./components/mentorsForm/MentorApplication";
import Partners from "./components/othersForm/Partners";
import Links from "./components/othersForm/Links";
import Help from "./components/othersForm/Help";
import Support from "./components/othersForm/Support";
import Contact from "./components/contactForm/Contact";
import CoinsPage from "./components/othersForm/CoinsPage";
import Frontend from "./components/frontendCourse/Frontend";
import Backend from "./components/backendCourse/Backend";
import Mobile from "./components/mobilDasturlash/Mobile";
import CyberSecurity from "./components/cyberSecurity/CyberSecurity";
import AI from "./components/ai/AI";
import GraphicDesign from "./components/grafikDesign/GraphicDesign";
import SMM from "./components/smm/SMM";
import Html from "./components/frontendCourse/Html";
import Css from "./components/frontendCourse/Css";
import Tailwind from "./components/frontendCourse/Tailwind";
import JavaScript from "./components/frontendCourse/JavaScript";
import TypeScript from "./components/frontendCourse/TypeScript";
import ReactJS from "./components/frontendCourse/ReactJS";
import VueJS from "./components/frontendCourse/VueJS";
import Nodejs from "./components/backendCourse/Nodejs";
import Expressjs from "./components/backendCourse/Expressjs";
import PostgreSQL from "./components/backendCourse/PostgreSQL";
import MongoDB from "./components/backendCourse/MongoDB";
import ReactNative from "./components/mobilDasturlash/ReactNative";
import Flutter from "./components/mobilDasturlash/Flutter";
import AndroidJava from "./components/mobilDasturlash/AndroidJava";
import IOSDevelopment from "./components/mobilDasturlash/IOSDevelopment";
import MachineLearning from "./components/ai/MachineLearning";
import DeepLearning from "./components/ai/DeepLearning";
import Cryptography from "./components/cyberSecurity/Cryptography";
import EthicalHacking from "./components/cyberSecurity/EthicalHacking";
import WebAppSecurity from "./components/cyberSecurity/WebAppSecurity";
import MalwareAnalysis from "./components/cyberSecurity/MalwareAnalisys";
import NaturalLanguageProcessing from "./components/ai/NaturalLanguageProcessing";
import ComputerVision from "./components/ai/ComputerVision";
import AdobePhotoshop from "./components/grafikDesign/AdobePhotoshop";
import AdobeIllustrator from "./components/grafikDesign/AdobeIllustrator";
import MotionGraphics from "./components/grafikDesign/MotionGraphics";
import YouTubeMarketing from "./components/smm/YouTubeMarketing";
import InstagramMarketing from "./components/smm/InstagramMarketing";
import FacebookAds from "./components/smm/FacebookAds";
import Bootstrap from "./components/frontendCourse/Bootstarp";
import UIDesign from "./components/grafikDesign/UIDesign";
import Payment from "./components/pricingForm/Payment";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import ScrollToTop from "./components/ScrollTop";
import PartnershipInquiry from "./components/othersForm/PartnershipInquiry";
import ForgotPassword from "./components/registerForms/ForgotPassword";
import GlobalAIChat from "./GlobalAIChat";
import Certificates from "./components/Certificates";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      <main className="flex-grow">
        <Routes>
          {" "}
          {/* Routes faqat Router ichida bo'lishi kerak */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-details" element={<AboutDetails />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/mentor-applacation" element={<MentorApplication />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/links" element={<Links />} />
          <Route path="/help" element={<Help />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/coins" element={<CoinsPage />} />
          <Route path="/courses/frontend" element={<Frontend />} />
          <Route path="/courses/backend" element={<Backend />} />
          <Route path="/courses/mobile" element={<Mobile />} />
          <Route path="/courses/cybersecurity" element={<CyberSecurity />} />
          <Route path="/courses/ai" element={<AI />} />
          <Route path="/courses/graphic" element={<GraphicDesign />} />
          <Route path="/courses/smm" element={<SMM />} />
          <Route path="/course/html" element={<Html />} />
          <Route path="/course/css" element={<Css />} />
          <Route path="/course/tailwind" element={<Tailwind />} />
          <Route path="/course/javascript" element={<JavaScript />} />
          <Route path="/course/typescript" element={<TypeScript />} />
          <Route path="/course/reactjs" element={<ReactJS />} />
          <Route path="/course/vuejs" element={<VueJS />} />
          <Route path="/course/bootstrap" element={<Bootstrap />} />
          <Route path="/course/nodejs" element={<Nodejs />} />
          <Route path="/course/expressjs" element={<Expressjs />} />
          <Route path="/course/postgresql" element={<PostgreSQL />} />
          <Route path="/course/mongodb" element={<MongoDB />} />
          <Route path="/course/react-native" element={<ReactNative />} />
          <Route path="/course/flutter" element={<Flutter />} />
          <Route path="/course/android-java" element={<AndroidJava />} />
          <Route path="/course/ios-development" element={<IOSDevelopment />} />
          <Route
            path="/course/machine-learning"
            element={<MachineLearning />}
          />
          <Route path="/course/deep-learning" element={<DeepLearning />} />
          <Route path="/course/cryptography" element={<Cryptography />} />
          <Route path="/course/ethical-hacking" element={<EthicalHacking />} />
          <Route path="/course/web-app-security" element={<WebAppSecurity />} />
          <Route
            path="/course/malware-analysis"
            element={<MalwareAnalysis />}
          />
          <Route
            path="/course/natural-language-processing"
            element={<NaturalLanguageProcessing />}
          />
          <Route path="/course/computer-vision" element={<ComputerVision />} />
          <Route path="/course/adobe-photoshop" element={<AdobePhotoshop />} />
          <Route
            path="/course/adobe-illustrator"
            element={<AdobeIllustrator />}
          />
          <Route path="/course/motion-graphics" element={<MotionGraphics />} />
          <Route
            path="/course/youtube-marketing"
            element={<YouTubeMarketing />}
          />
          <Route
            path="/course/instagram-marketing"
            element={<InstagramMarketing />}
          />
          <Route path="/course/facebook-ads" element={<FacebookAds />} />
          <Route path="/course/ui-ux-design" element={<UIDesign />} />
          <Route path="payment" element={<Payment />} />
          <Route path="policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="partnership" element={<PartnershipInquiry />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <GlobalAIChat />
      <Footer />
    </div>
  );
}

export default App;
