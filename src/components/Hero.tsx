import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Carousel from './PicSlideshow.tsx';

import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

const images = [
  { label: 'pic2', imgPath: '/pic2.jpg' },
  { label: 'pic1', imgPath: '/pic1.jpg' },
  { label: 'pic3', imgPath: '/pic3.jpg' },
];

const highlight = { color: '#e8bffb', fontWeight: 'bold' };

function SocialLinks() {
  const [tooltipTitle, setTooltipTitle] = useState('Email');
  const [emailIconColor, setEmailIconColor] = useState('#B8BABC');
  const [githubIconColor, setGithubIconColor] = useState('#B8BABC');
  const [linkedinIconColor, setLinkedinIconColor] = useState('#B8BABC');

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('truthesh@gmail.com');
      setTooltipTitle('Copied!');
    } catch (err) {
      setTooltipTitle('Failed to copy!');
    }
    setTimeout(() => setTooltipTitle('Email'), 2000);
  };

  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ ml: -1 }}>
      <Tooltip title={tooltipTitle}>
        <IconButton
          onClick={copyToClipboard}
          aria-label="Email"
          sx={{ color: emailIconColor, transition: 'color 0.4s ease' }}
          onMouseEnter={() => setEmailIconColor('#e8bffb')}
          onMouseLeave={() => setEmailIconColor('#B8BABC')}
        >
          <EmailIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="GitHub">
        <IconButton
          component="a"
          href="https://github.com/truth771"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          sx={{ color: githubIconColor, transition: 'color 0.4s ease' }}
          onMouseEnter={() => setGithubIconColor('#e8bffb')}
          onMouseLeave={() => setGithubIconColor('#B8BABC')}
        >
          <GitHubIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="LinkedIn">
        <IconButton
          component="a"
          href="https://www.linkedin.com/in/ruthesh-thavamani/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          sx={{ color: linkedinIconColor, transition: 'color 0.4s ease' }}
          onMouseEnter={() => setLinkedinIconColor('#e8bffb')}
          onMouseLeave={() => setLinkedinIconColor('#B8BABC')}
        >
          <LinkedInIcon />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={{
        width: '100%',
        minHeight: '100vh',
        bgcolor: '#1E1F22',
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 12, sm: 14 },
        pb: { xs: 8, sm: 10 },
      }}
    >
      <Container>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={8}>
            <Typography variant="h5" color="text.secondary" sx={{ mb: { xs: 2, sm: 4 } }}>
              <span style={highlight}>Hello!</span> I'm <span style={highlight}>Ruthesh</span>.
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: { xs: 2, sm: 4 } }}>
              I'm pursuing a <span style={highlight}>Master's Degree in CSE</span> at the{' '}
              <span style={highlight}>University of Michigan</span>, expecting to graduate in December 2027.
              Some of the areas I'm interested in are <span style={highlight}>systems infra</span> and{' '}
              <span style={highlight}>LLM agentic flows</span>.
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: { xs: 2, sm: 4 } }}>
              Feel free to connect with me to discuss opportunities, collaborations, or shared interests in technology and innovation.
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: { xs: 2, sm: 3 } }}>
              In the meantime, check out the rest of my website<span style={highlight}>!</span>
            </Typography>
            <SocialLinks />
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ width: '100%', display: 'flex', justifyContent: { xs: 'center', md: 'right' } }}>
              <Carousel images={images} width={260} captions={[]} scaleOnHover={1.1} tiltOnHover={true} glowOnHover={true} speed={5000} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
