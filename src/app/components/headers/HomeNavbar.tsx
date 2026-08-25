import { NavLink } from "react-router-dom";
import { Box, Button, Container, Stack } from "@mui/material";

export function HomeNavbar() {
  const authMember = null;

  return (
    <div className='home-navbar'>
      <Container className='navbar-container'>
        <Box>
          <NavLink to='/'>
            <img className='brand-logo' src='/icons/zayn-logo.png' alt='ZAYN' />
          </NavLink>
        </Box>

        <Stack direction='row' className='navbar-menu'>
          <Box className='hover-line'>
            <NavLink to='/products'>NEW COLLECTION</NavLink>
          </Box>

          <Box className='hover-line'>
            <NavLink to='/products'>SUITS</NavLink>
          </Box>

          <Box className='hover-line'>
            <NavLink to='/products'>T-SHIRTS</NavLink>
          </Box>

          <Box className='hover-line'>
            <NavLink to='/products'>TROUSERS</NavLink>
          </Box>

          <Box className='hover-line'>
            <NavLink to='/products'>ACCESSORIES</NavLink>
          </Box>

          <Box className='search-button'>
            <button aria-label='Search'>
              <svg
                width='19'
                height='19'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <circle cx='11' cy='11' r='7.5' />
                <path d='M16.5 16.5L21 21' />
              </svg>
            </button>
          </Box>

          <Box className='hover-line'>
            <NavLink to='/member-page'>MY PAGE</NavLink>
          </Box>

          <Box className='basket-button'>
            <button aria-label='Basket'>
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M6 8h12l1 13H5L6 8Z' />
                <path d='M9 8V6a3 3 0 0 1 6 0v2' />
              </svg>
              <span>0</span>
            </button>
          </Box>

          <Button className='login-button'>SIGN IN</Button>
        </Stack>
      </Container>
    </div>
  );
}
