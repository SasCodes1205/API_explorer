import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Tab from '@mui/material/Tab';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import 'highlight.js/styles/night-owl.css';
import Highlight from 'react-highlight';

export default function CodeSnippet() {
  const [value, setValue] = React.useState('1');
  const [copySuccess, setCopySuccess] = React.useState(false);

  // Code snippets for tabs
  const codeSnippets: Record<string, { lang: string; code: string }> = {
    '1': { lang: 'javascript', code: `// JavaScript example: fetch user data
async function fetchUser(userId) {
  try {
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);
    if (!response.ok) throw new Error('Network response was not ok');
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Fetch user failed:', error);
    return null;
  }
}

// Usage
fetchUser(123).then(user => console.log(user));` },
    '2': { lang: 'typescript', code: `// TypeScript example: typed function with interface
interface User {
  id: number;
  name: string;
  email: string;
}

async function fetchUser(userId: number): Promise<User | null> {
  try {
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);
    if (!response.ok) throw new Error('Network error');
    const user: User = await response.json();
    return user;
  } catch (error) {
    console.error(error);
    return null;
  }
}

// Usage
fetchUser(123).then(user => {
  if (user) {
    console.log(user.name);
  }
});` },
    '3': { lang: '', code: 'Add Language Panel Placeholder' },
  };

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    setCopySuccess(false);
  };

  // Copy code to clipboard
  const handleCopy = () => {
    const codeToCopy = codeSnippets[value]?.code || '';
    navigator.clipboard.writeText(codeToCopy).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  return (
    <Box
      sx={{
        maxWidth: 'calc(100vw - 32px)', 
        width: 600,
        margin: '20px auto',
      }}
    >
      <Paper elevation={3} sx={{ backgroundColor: '#011627' }}>
        <TabContext value={value}>
          <Box
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              position: 'relative',
              backgroundColor: '#EEEDF4',
              // Responsive: Stack tabs vertically on extra small screens
              '@media (max-width:600px)': {
                display: 'flex',
                flexDirection: 'column',
              },
            }}
          >
            <TabList
              textColor="secondary"
              indicatorColor="secondary"
              onChange={handleChange}
              aria-label="code-languages"
              sx={{
                // Make tabs scrollable horizontally on small screens
                overflowX: 'auto',
                '@media (max-width:600px)': {
                  overflowX: 'visible', // full width on column layout
                },
              }}
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
            >
              <Tab label="JS" value="1" />
              <Tab label="TS" value="2" />
              <Tab label="ADD LANGUAGE" value="3" />
            </TabList>

            {value !== '3' && (
              <Tooltip title={copySuccess ? 'Copied!' : 'Copy to clipboard'}>
                <IconButton
                  onClick={handleCopy}
                  size="small"
                  sx={{
                    position: { xs: 'static', sm: 'absolute' }, // static on xs for stacked layout
                    right: 8,
                    top: 8,
                    color: copySuccess ? 'success.main' : 'text.secondary',
                    ml: { xs: 'auto', sm: 0 }, // margin-left auto on xs so it goes to the right in flex column
                    mb: { xs: 1, sm: 0 },
                  }}
                  aria-label="copy code to clipboard"
                >
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>

          {Object.entries(codeSnippets).map(([key, { lang, code }]) => (
            <TabPanel
              key={key}
              value={key}
              sx={{
                position: 'relative',
                p: 2,
                fontSize: '1rem',
                '@media (max-width:600px)': {
                  p: 1,
                },
              }}
            >
              {lang ? (
                <Box
                  sx={{
                    backgroundColor: '#011627',
                    borderRadius: 1,
                    p: 2,
                    overflowX: 'auto',      // horizontal scroll <--->
                    overflowY: 'auto',       // vertical scroll |
                    maxHeight: 200,          // fixed max height (adjust as you want)
                    fontFamily: `'Fira Code', monospace, 'Courier New', Courier, monospace`,
                    fontSize: '0.95rem',
                    // responsive adjustments if needed
                    '@media (max-width:600px)': {
                    maxHeight: 200,
                    p: 1,
                    fontSize: '0.85rem',
                    },
                }}
                >
                  <Highlight className={lang}>{code}</Highlight>
                </Box>
              ) : (
                <Box>{code}</Box>
              )}
            </TabPanel>
          ))}
        </TabContext>
      </Paper>
    </Box>
  );
}
