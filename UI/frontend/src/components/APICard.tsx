import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  IconButton,
  styled,
  useTheme,
  Tooltip,
  Divider,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

interface ApiCardProps {
  method: string;
  title: string;
  subtitle?: string;
  endpoint: string;
  description?: string;
  onViewDetails?: () => void;
  topRightIcon?: React.ReactNode;
}

const StyledPaper = styled(Paper)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  padding: theme.spacing(3),
  backgroundColor: theme.palette.mode === "dark" ? "#1E1E24" : "#FFFFFF",
  boxShadow: "0px 6px 16px rgba(0,0,0,0.08)",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.25s ease",
  marginBottom: theme.spacing(3),
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
  },
}));

const MethodChip = styled(Chip)<{ method: string }>(({ method }) => {
  const colors: Record<
    string,
    { bg: string; color: string }
  > = {
    post: { bg: "#E6F4EA", color: "#137333" },
    get: { bg: "#E8F0FE", color: "#174EA6" },
    put: { bg: "#FEF7E0", color: "#8C6D1F" },
    delete: { bg: "#FCE8E6", color: "#C5221F" },
    default: { bg: "#F1F3F4", color: "#3C4043" },
  };

  const { bg, color } = colors[method] || colors.default;

  return {
    fontWeight: 600,
    textTransform: "uppercase",
    height: 26,
    fontSize: "0.75rem",
    backgroundColor: bg,
    color,
    letterSpacing: "0.5px",
  };
});

export default function ApiCard({
  method,
  title,
  subtitle,
  endpoint,
  description,
  onViewDetails,
  topRightIcon,
}: ApiCardProps) {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(endpoint);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <StyledPaper elevation={2}>
      {/* Header row */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        mb={2}
        flexWrap="wrap"
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 0.5 }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <MethodChip label={method} method={method?.toLowerCase()} />
          {topRightIcon}
        </Box>
      </Box>

      {/* Divider */}
      <Divider sx={{ mb: 2 }} />

      {/* Endpoint with Copy button */}
      <Box
        sx={{
          position: "relative",
          backgroundColor:
            theme.palette.mode === "dark" ? "grey.800" : "grey.100",
          px: 2,
          py: 1,
          borderRadius: 1.5,
          fontFamily: "monospace",
          mb: description ? 2 : 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        <Typography
          variant="body2"
          sx={{
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {endpoint}
        </Typography>
        <Tooltip title={copied ? "Copied!" : "Copy"} placement="top">
          <IconButton
            onClick={handleCopy}
            size="small"
            sx={{
              ml: 1,
              color: "grey.600",
              "&:hover": { backgroundColor: "grey.300" },
              flexShrink: 0,
            }}
          >
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Optional description */}
      {description && (
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", mt: 1.5, lineHeight: 1.6 }}
        >
          {description}
        </Typography>
      )}
    </StyledPaper>
  );
}
