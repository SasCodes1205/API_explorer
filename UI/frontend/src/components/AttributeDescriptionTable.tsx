import React from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface AttributeDescriptionTableProps {
  open: boolean;
  onClose: () => void;
  attributeDetails: any[];
}

export default function AttributeDescriptionTable({ open, onClose, attributeDetails }: AttributeDescriptionTableProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Attribute Details
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        {attributeDetails.length === 0 ? (
          <Typography>No details available.</Typography>
        ) : (
          <TableContainer component={Paper}>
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
                {attributeDetails.map((detail: any) => (
                  <TableRow key={detail.attributeDetailId}>
                    <TableCell>{detail.attributeDetailId}</TableCell>
                    <TableCell>{detail.attributeDetailName}</TableCell>
                    <TableCell>{detail.dataType}</TableCell>
                    <TableCell>{detail.isRequired ? "Yes" : "No"}</TableCell>
                    <TableCell>{detail.description || "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
    </Dialog>
  );
}
