// summaryContainerStyles.ts
import { CSSProperties } from "react";

const styles: {
  container: CSSProperties;
  image: CSSProperties;
  title: CSSProperties;
  recordSection: CSSProperties;
  recordBox: CSSProperties;
  recordTitle: CSSProperties;
  recordNumber: CSSProperties;
  line: CSSProperties;
} = {
  container: {
    backgroundColor: "#ffffff",
    // boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    // padding: "20px",
    // marginBottom: "10px",
    display: "flex",
    flexDirection: "row",
    width: "100%", // Make width responsive
    height: "100%", // Make height responsive
  },
  image: {
    width: "120px", // Set max width relative to its container
    height: "80px", // Set max height relative to its container
    alignSelf: "center",
    margin:"20px"

  },
  title: {
    color: "#163952",
    paddingLeft: "14px",
    fontSize: "0.9rem",
    fontWeight: 600,
    marginBottom: "0px",
  },
  recordSection: {
    display: "flex",
    justifyContent: "space-around",
    padding: "5px",
    marginTop: "0px",
    lineHeight: "2px",
  },
  recordBox: {
    textAlign: "left",
    paddingLeft: "10px",
  },
  recordTitle: {
    color: "#718EBF",
    fontSize: "0.75rem",
    fontWeight: 400,
    lineHeight: "16px"
  },
  recordNumber: {
    color: "#163952",
    fontSize: "1rem",
    fontWeight: "bold",
    fontFamily: "Inter",
  },
  line: {
    height: "100%",
    width: "2px",
    backgroundColor: "red",
    margin: "10px",
  },
};

export default styles;
