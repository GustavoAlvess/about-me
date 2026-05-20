import { Link } from 'react-scroll'; 
import styles from './Navbar.module.css';

export default function Navbar() {
  const linksNav = [
    { id: 'hero', label: 'Início' },
    { id: 'education', label: 'Acadêmico' },
    { id: 'services', label: 'Serviços' },
    { id: 'testimonials', label: 'Depoimentos' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'contact', label: 'Contato' }
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        Gustavo<span className={styles.logoHighlight}>Dev</span>
      </div>
      
      <div className={styles.navLinks}>
        {linksNav.map((link) => (
          <Link 
            key={link.id}
            to={link.id} 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            activeClass={styles.active}
            className={styles.navLinkItem}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}