import Box from "@mui/material/Box";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import ActivityBar from "./components/ActivityBar";
import Intro from "./pages/Intro";
import Contact from "./pages/Contact";
import MySkills from "./pages/MySkills";
import MyWorks from "./pages/MyWorks";
import MyResume from "./pages/MyResume";
import ScrollSoap from "./effects/ScrollSoap";
import GrainientBackground from "./effects/GrainientBackground";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen flex flex-col text-text bg-bg relative overflow-hidden">
      <ScrollSoap />
      <GrainientBackground />

      <Header />
      <ActivityBar />
      <main className="flex-grow relative z-10">
        {/* <Banner /> */}
        <Box component="main" className="flex flex-col w-full min-h-0">
          <Intro />
          <MyWorks />
          <MySkills />
          <MyResume />
          <Contact />
        </Box>
      </main>
      <Footer />
    </div>
  );
}

export default App;
