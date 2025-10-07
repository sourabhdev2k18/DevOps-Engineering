import { Typography, Box } from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";

const UnderDevelopment = ({
  message = "This feature is under development.",
}) => (
  <Box
    display="flex"
    flexDirection={"column"}
    justifyContent="center"
    alignItems="center"
    height="50vh"
    px={2}
    sx={{
      bgColor: "linear-gradient(90deg,	#6d6d6d, #353535)",
      color: "rgb(255, 255, 255)",
    }}
  >
    <BuildIcon sx={{ fontSize: 60, color: "#1ABC9C" }} />
    <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
      {message}
    </Typography>
  </Box>
);

export default UnderDevelopment;
