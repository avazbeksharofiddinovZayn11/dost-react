import { NavLink } from "react-router-dom";
import { Box, Container } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

export function Footer() {
  return (
    <footer className='footer'>
      <Container className='footer-container'>
        <Box className='footer-top'>
          <Box className='footer-brand'>
            <NavLink to='/' className='footer-logo-link'>
              <img
                src='/icons/zayn-logo.png'
                alt='ZAYN'
                className='footer-logo'
              />
            </NavLink>

            <p className='footer-description'>
              Discover your style.
              <br />
              Define your ZAYN.
            </p>
          </Box>

          <Box className='footer-links'>
            <Box className='footer-column'>
              <h4>Explore</h4>
              <NavLink to='/'>Home</NavLink>
              <NavLink to='/products'>Products</NavLink>
              <NavLink to='/orders'>Orders</NavLink>
            </Box>

            <Box className='footer-column'>
              <h4>Support</h4>
              <NavLink to='/help'>Help</NavLink>
              <NavLink to='/contact'>Contact</NavLink>
            </Box>

            <Box className='footer-column'>
              <h4>Follow us</h4>

              <a href='https://instagram.com' target='_blank' rel='noreferrer'>
                <InstagramIcon />
                Instagram
              </a>

              <a href='https://facebook.com' target='_blank' rel='noreferrer'>
                <FacebookIcon />
                Facebook
              </a>

              <a href='https://tiktok.com' target='_blank' rel='noreferrer'>
                <MusicNoteIcon />
                TikTok
              </a>
            </Box>
          </Box>
        </Box>

        <Box className='footer-bottom'>
          <p>© 2026 ZAYN. All rights reserved.</p>

          <Box className='footer-policy'>
            <a href='#'>Privacy Policy</a>
            <a href='#'>Terms of Service</a>
          </Box>
        </Box>
      </Container>
    </footer>
  );
}
