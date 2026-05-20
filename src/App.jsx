import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Education from './components/Education/Education';
import Services from './components/Servicos/Services';
import Testimonials from './components/Testmonials/Testmonials';
import Portfolio from './components/Portfolio/Portfolio';
import Contact from './components/Contact/Contact';

// Arquivo de estilos globais (se você tiver um para resetar margens, etc.)
import './App.css'; 

function App() {
  return (
    <>
      {/* O menu fica fixo no topo da tela */}
      <Navbar />
      
      {/* Conteúdo principal na ordem exata da sua Navbar */}
      <main>
        <Hero />
        <Education />
        <Services />
        <Testimonials />
        <Portfolio /> {/* Posicionado estrategicamente antes do contato */}
        <Contact />
      </main>
    </>
  );
}

export default App;