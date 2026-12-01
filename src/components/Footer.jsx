import {
  Box,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { AUTHOR } from '../config/author';

const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  x: XIcon,
  youtube: YouTubeIcon,
};

// 'https://devmirzo.uz' → 'devmirzo.uz' (URL noto'g'ri bo'lsa, oddiy matn)
function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return 'Website';
  }
}

// Hamma ikonka tugmalari bir xil ko'rinishda bo'lishi uchun bitta komponent
function SocialLink({ href, label, Icon }) {
  return (
    <Tooltip title={label}>
      <IconButton
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        size="small"
        sx={{
          color: 'text.secondary',
          '&:hover': { color: 'primary.main' },
        }}
      >
        <Icon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: { xs: 3, sm: 4 }, textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        Built by{' '}
        <Link
          href={AUTHOR.website}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="primary"
          fontWeight={700}
        >
          {AUTHOR.name}
        </Link>
      </Typography>

      {/* flexWrap: tor ekranda ikonkalar sig'masa keyingi qatorga o'tadi */}
      <Stack
        direction="row"
        justifyContent="center"
        flexWrap="wrap"
        useFlexGap
        spacing={0.5}
        sx={{
          mt: 0.5,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        {AUTHOR.links.map(({ id, label, href }) => (
          <SocialLink
            key={id}
            href={href}
            label={label}
            Icon={ICONS[id] ?? LanguageIcon}
          />
        ))}

        <SocialLink
          href={AUTHOR.website}
          label={getHostname(AUTHOR.website)}
          Icon={LanguageIcon}
        />
      </Stack>
    </Box>
  );
}
