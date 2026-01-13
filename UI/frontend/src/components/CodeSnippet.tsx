import * as React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Tab from "@mui/material/Tab";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import "highlight.js/styles/night-owl.css";
import Highlight from "react-highlight";

interface CodeSnippetProps {
  endpointData?: any;
}

// utility functions
function buildJsonFromAttributes(attributes: any[]) {
  const obj: any = {};
  attributes.forEach(attr => {
    if (attr.dataType?.toLowerCase() === "object") {
      obj[attr.attributeName] = attr.attributeDetails?.length
        ? buildJsonFromDetails(attr.attributeDetails)
        : {};
    } else {
      obj[attr.attributeName] = getSampleValue(attr.dataType);
    }
  });
  return obj;
}

function buildJsonFromDetails(details: any[]) {
  const obj: any = {};
  details.forEach(detail => {
    obj[detail.attributeDetailName] = getSampleValue(detail.dataType);
  });
  return obj;
}

function getSampleValue(dataType: string) {
  switch (dataType?.toLowerCase()) {
    case "int":
    case "number":
      return 0;
    case "boolean":
      return true;
    case "array":
      return [];
    case "string":
    default:
      return "string";
  }
}

export default function CodeSnippet({ endpointData }: CodeSnippetProps) {
  const [value, setValue] = React.useState("1");
  const [copySuccess, setCopySuccess] = React.useState(false);

  const jsonCode = endpointData?.attributes
    ? JSON.stringify(buildJsonFromAttributes(endpointData.attributes), null, 2)
    : JSON.stringify({ message: "No data available" }, null, 2);

  const codeSnippets: Record<string, { lang: string; code: string }> = {
    "1": { lang: "json", code: jsonCode },
  };

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    setCopySuccess(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[value].code);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <Box sx={{ maxWidth: "95vw", width: 650, margin: "30px auto" }}>
      <Paper elevation={5} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TabContext value={value}>
          {/* Tab header */}
          <Box sx={{ position: "relative", backgroundColor: "#f5f5f5", borderBottom: 1, borderColor: "divider" }}>
            <TabList
              onChange={handleChange}
              aria-label="code-languages"
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
              sx={{
                "& .MuiTab-root": {
                  fontWeight: 600,
                  textTransform: "uppercase",
                  minWidth: 80,
                  color: "#555",
                },
                "& .Mui-selected": {
                  color: "#000",
                  fontWeight: 700,
                },
              }}
            >
              <Tab label="JSON" value="1" />
            </TabList>

            <Tooltip title={copySuccess ? "Copied!" : "Copy to clipboard"} placement="top">
              <IconButton
                onClick={handleCopy}
                size="small"
                sx={{
                  position: "absolute",
                  right: 10,
                  top: 10,
                  bgcolor: copySuccess ? "success.main" : "background.paper",
                  color: copySuccess ? "#fff" : "text.secondary",
                  "&:hover": {
                    bgcolor: copySuccess ? "success.dark" : "grey.200",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Tab panels */}
          {Object.entries(codeSnippets).map(([key, { lang, code }]) => (
            <TabPanel key={key} value={key} sx={{ p: 0 }}>
              <Box
                sx={{
                  backgroundColor: "#011627",
                  color: "#fff",
                  fontFamily: "'Fira Code', monospace",
                  borderRadius: 0,
                  p: 3,
                  overflow: "auto",
                  maxHeight: 450,
                  boxShadow: "inset 0 0 10px rgba(0,0,0,0.3)",
                }}
              >
                <Highlight className={lang}>{code}</Highlight>
              </Box>
            </TabPanel>
          ))}
        </TabContext>
      </Paper>
    </Box>
  );
}
