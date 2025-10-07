import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2";

export default function AuthLeftSection({ icon, alt, backgroundColor }) {
  return (
    <Grid
      size={{ xs: 12, sm: 6, md: 6 }}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: { backgroundColor },
        height: "100%",
      }}
    >
      <Box
        component="img"
        src={icon}
        alt={alt}
        sx={{
          width: { xs: "80%", sm: "100%" },
          maxWidth: "450px",
          height: "auto",
        }}
      />
    </Grid>
  );
}
