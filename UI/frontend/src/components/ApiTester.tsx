import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Paper,
} from "@mui/material";
import axios from "axios";

const ApiTester = () => {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const parsedBody = body ? JSON.parse(body) : undefined;
      const res = await axios({
        method,
        url,
        data: parsedBody,
      });
      setResponse({
        status: res.status,
        data: res.data,
        headers: res.headers,
      });
    } catch (err: any) {
      setResponse({
        error: err.message,
        data: err.response?.data,
        status: err.response?.status,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: "auto" }}>
      <Typography variant="h6" mb={2}>Real-Time API Tester</Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField
          select
          label="Method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          sx={{ width: 120 }}
        >
          {["GET", "POST", "PUT", "DELETE"].map((m) => (
            <MenuItem key={m} value={m}>{m}</MenuItem>
          ))}
        </TextField>

        <TextField
          label="API Endpoint"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </Box>

      {["POST", "PUT"].includes(method) && (
        <TextField
          label="Request Body (JSON)"
          multiline
          rows={5}
          fullWidth
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder='{"key": "value"}'
          sx={{ mb: 2 }}
        />
      )}

      <Button
        variant="contained"
        onClick={handleSend}
        disabled={!url || loading}
      >
        {loading ? "Sending..." : "Send Request"}
      </Button>

      {response && (
        <Paper sx={{ mt: 3, p: 2, backgroundColor: "#f9f9f9" }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Status: {response.status || "Error"}
          </Typography>
          <Typography variant="subtitle2">Response:</Typography>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {JSON.stringify(response.data || response.error, null, 2)}
          </pre>
        </Paper>
      )}
    </Box>
  );
};

export default ApiTester;
