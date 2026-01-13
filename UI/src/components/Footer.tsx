import { Box, Grid, Typography, IconButton, Link, Stack } from '@mui/material';
import { FacebookIcon, GitHubIcon, LinkedInIcon, XIcon } from '../assets/dashboardCardImages';

function Footer() {
  return (
    <Grid
      sx={{
        bgcolor: '#222',
        color: '#fff',
        py: { xs: 4, md: 5 },
        px: { xs: 2, md: 8 },
        mt: 'auto',
      }}
    >
      <Grid container spacing={10}>
        {/* COLUMN 1: Brand */}
        <Grid spacing={4} sx={{xs: 12, md: 4}} >
          <Stack spacing={3}>
            <Typography
              sx={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: "#FFFFFF",
                fontFamily: "'Montserrat', sans-serif",
                textAlign: "left"
              }}
            >
              Entuition API
            </Typography>
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 'medium',
                color: "#EDEDF2",
                fontFamily: "'Roboto', sans-serif",
                textAlign: "left"
              }}
            >
              Empowering developers with robust, secure, and scalable API solutions. <br /> Build the future of your applications with our comprehensive platform.
            </Typography>
            <Stack direction="row" spacing={2}>
              <IconButton><XIcon /></IconButton>
              <IconButton><LinkedInIcon /></IconButton>
              <IconButton><FacebookIcon /></IconButton>
              <IconButton><GitHubIcon /></IconButton>
            </Stack>
          </Stack>
        </Grid>


        {/* COLUMN 2: Documentation */}
        <Grid sx={{xs: 12, md: 4}} >
          <Typography
            sx={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: "#FFFFFF",
              fontFamily: "'Montserrat', sans-serif",
              textAlign: "right",
              mb: 2
            }}
          >
            Documentation
          </Typography>
          <Stack spacing={1}>
            <Link href="#" underline="hover" color="#fff">Authentication</Link>
            <Link href="#" underline="hover" color="#fff">Sales Order</Link>
            <Link href="#" underline="hover" color="#fff">API Reference</Link>
            <Link href="#" underline="hover" color="#fff">Code Examples</Link>
          </Stack>
        </Grid>

        {/* COLUMN 3: Support */}
        <Grid sx={{xs: 12, md: 4}} >
          <Typography
            sx={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: "#FFFFFF",
              fontFamily: "'Montserrat', sans-serif",
              textAlign: "left",
              mb: 2
            }}
          >
            Support
          </Typography>
          <Stack spacing={1}>
            <Link href="#" underline="hover" color="#fff">Authentication</Link>
            <Link href="#" underline="hover" color="#fff">Sales Order</Link>
            <Link href="#" underline="hover" color="#fff">API Reference</Link>
            <Link href="#" underline="hover" color="#fff">Code Examples</Link>
          </Stack>
        </Grid>

      </Grid>

      {/* Bottom Bar */}
      <Box
        sx={{
          mt: 6,
          display: 'flex',
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          borderTop: '1px solid #444',
          pt: 3,
        }}
      >
        <Typography
          sx={{
            fontSize: '16px',
            color: "#FFFFFF",
            fontFamily: "'Roboto', sans-serif",
            textAlign: "left",
            mb: { xs: 2, md: 0 }
          }}
        >
          © 2025 Entuition API. All rights reserved. Built with ♥ for developers.
        </Typography>
        <Stack direction="row" spacing={2}>
          <Link href="#" underline="hover" color="#EDEDF2">Privacy Policy</Link>
          <Link href="#" underline="hover" color="#EDEDF2">Terms of Service</Link>
          <Link href="#" underline="hover" color="#EDEDF2">Cookie Policy</Link>
        </Stack>
      </Box>
    </Grid>
  );
}

export default Footer;
