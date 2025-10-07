import { Typography, Container } from "@mui/material";
export default function Footer() {
  return (
    // <Container>
    <Typography
      variant="body2"
      // color="#B6B9BF"
      color="#FFF"
      // color=""
      // backgroundColor="#eaeaea"
      sx={{
        textAlign: "right",
        // marginLeft: "310px",
        // marginTop: "30px",
        paddingRight: "10px",
      }}
    >
      Copyright © 2025 Intelliswift. All rights reserved. |{" "}
      <a href="#" style={{ color: "#4368C1" }}>
        Terms of use
      </a>{" "}
      |{" "}
      <a href="#" style={{ color: "#4368C1" }}>
        Privacy Policy
      </a>
    </Typography>
    // </Container>
  );
}
