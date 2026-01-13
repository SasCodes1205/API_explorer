import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Collapse,
  CircularProgress,
  Tabs,
  Tab,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import ApiCard from "../components/APICard";
import CodeSnippet from "./CodeSnippet";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

interface BodyProps {
  selectedEndpoint: any;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return <div hidden={value !== index}>{value === index && <Box sx={{ pt: 2 }}>{children}</Box>}</div>;
}


const errorResponses = [
  {
    label: "Duplicate Payload",
    bg: "#fff0f0",
    json: {
      success: false,
      message: "All requests were invalid.",
      data: [
        {
          payload: {},
          success: false,
          message: "Duplicate payload detected. Try again after 10 minutes.",
        },
      ],
    },
  },
  {
    label: "Missing RequestId",
    bg: "#fff0f0",
    json: { success: false, message: "RequestId is required." },
  },
  {
    label: "Invalid Module",
    bg: "#fff0f0",
    json: {
      success: false,
      message: "All requests were invalid.",
      data: [{ payload: {}, success: false, message: "Invalid module name." }],
    },
  },
  {
    label: "Missing Properties",
    bg: "#fff0f0",
    json: {
      success: false,
      message: "All requests were invalid.",
      data: [{ payload: {}, success: false, message: "Missing required properties: " }],
    },
  },
];



export default function Body({ selectedEndpoint }: BodyProps) {
  const [openRows, setOpenRows] = useState<{ [key: string]: boolean }>({});
  const [tabIndex, setTabIndex] = useState(0);

  const toggleRow = (id: string | number) => {
    setOpenRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTabChange = (_: React.SyntheticEvent, newIndex: number) => {
    setTabIndex(newIndex);
  };

  if (!selectedEndpoint) {
    return (
      <Box sx={{ p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  const { method, description, formName, url, attributes } = selectedEndpoint;
console.log("Selected Endpoint:", selectedEndpoint);
console.log("Attributes:", selectedEndpoint?.attributes);
selectedEndpoint?.attributes?.forEach(attr => {
  console.log("Attribute:", attr);
  console.log("Attribute Details:", attr.attributeDetails);
});

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 900, margin: "0 auto" }}>
      {/* body section */}
      <Box sx={{ mt: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {description || "No title available."}
        </Typography>
        <Typography variant="body2" color="#555">
          {selectedEndpoint?.body || "No body content available."}
        </Typography>
      </Box>

      {/* api card*/}
      <ApiCard
        method={method}
        title={description}
        subtitle={formName}
        endpoint={url}
        description={description}
        onViewDetails={() => alert("View details clicked")}
      />


      {/* atttr table*/}
      {attributes && attributes.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Endpoint Attributes
          </Typography>
          <Box sx={{ overflowX: "auto" }}>
            <TableContainer
              component={Paper}
              sx={{ borderRadius: 2, boxShadow: "0 4px 12px rgba(0,0,0,0.05)", minWidth: 650 }}
            >
              <Table size="small">
                <TableHead sx={{ backgroundColor: "#E0E0E0" }}>
                  <TableRow>
                    <TableCell />
                    <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Required</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {attributes.map((attr: any, i: number) => (
                <React.Fragment key={attr.attributeId || i}>
                  <TableRow>
                    <TableCell>
                      {attr.dataType?.toLowerCase() === "object" && (
                        <IconButton size="small" onClick={() => toggleRow(attr.attributeId || i)}>
                          {openRows[attr.attributeId || i] ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                        </IconButton>
                      )}
                    </TableCell>
                    <TableCell>{attr.attributeId}</TableCell>
                    <TableCell>{attr.attributeName}</TableCell>
                    <TableCell>{attr.dataType}</TableCell>
                    <TableCell>{attr.isRequired ? "Yes" : "No"}</TableCell>
                    <TableCell>{attr.description || "-"}</TableCell>
                  </TableRow>

                  {attr.dataType?.toLowerCase() === "object" && (
                    <TableRow>
                      <TableCell colSpan={6} style={{ paddingBottom: 0, paddingTop: 0 }}>
                        <Collapse in={openRows[attr.attributeId || i]} timeout="auto" unmountOnExit>
                          <Box margin={2}>
                            <Typography variant="subtitle2" gutterBottom>
                              Attribute Details
                            </Typography>
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>ID</TableCell>
                                  <TableCell>Name</TableCell>
                                  <TableCell>Type</TableCell>
                                  <TableCell>Required</TableCell>
                                  <TableCell>Description</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {attr.attributeDetails?.map((detail: any, j: number) => (
                                  <TableRow key={detail.attributeDetailId || j}>
                                    <TableCell>{detail.attributeDetailId}</TableCell>
                                    <TableCell>{detail.attributeDetailName}</TableCell>
                                    <TableCell>{detail.dataType}</TableCell>
                                    <TableCell>{detail.isRequired ? "Yes" : "No"}</TableCell>
                                    <TableCell>{detail.description || "-"}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))}

                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* request json code snippet */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Request JSON Code Snippet
            </Typography>
            <CodeSnippet endpointData={selectedEndpoint} />
          </Box>

          {/* success response */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Success Response
            </Typography>
            <Paper elevation={3} sx={{ p: 2, backgroundColor: "#f5f5f5" }}>
              <SyntaxHighlighter language="json" style={nightOwl}>
                {JSON.stringify(
                  {
                    success: true,
                    message: "Some or all payloads were processed successfully.",
                    data: [
                      {
                        queueid: "c9e8250b-aafd-4c3d-aba7-bbe9da6a0782",
                        success: true,
                        message: "Payload received successfully.",
                      },
                    ],
                  },
                  null,
                  2
                )}
              </SyntaxHighlighter>
            </Paper>
          </Box>


          {/* Error Responses in tab view */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Error Responses
            </Typography>

            <Tabs
              value={tabIndex}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ mb: 2 }}
            >
              {errorResponses.map((err, i) => (
                <Tab key={i} label={err.label} />
              ))}
            </Tabs>

            {errorResponses.map((err, i) => (
              <TabPanel key={i} value={tabIndex} index={i}>
                <Paper elevation={3} sx={{ p: 2, backgroundColor: err.bg }}>
                  <SyntaxHighlighter language="json" style={nightOwl}>
                    {JSON.stringify(err.json, null, 2)}
                  </SyntaxHighlighter>
                </Paper>
              </TabPanel>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
