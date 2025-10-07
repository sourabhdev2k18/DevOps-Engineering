import { Toolbar, Drawer, Alert } from "@mui/material";

export default function Notification({ open, toggleDrawer, pipelineData }) {
  return (
    <Drawer
      anchor="right"
      variant="temporary"
      open={open}
      onClose={toggleDrawer(false)}
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          // position: "absolute",
          // border: "1px solid green",
          height: "89vh",
           top: "10.5%",
          backgroundColor: "#F2F5FA",
        },
      }}
    >
      <Toolbar />
     
      {Object.keys(pipelineData).map((e) => (
        <div key={e}>
          <label
            style={{
              backgroundColor: "#b5bdc7",
              padding: "10px",
              display: "block",
            }}
          >
            {e}
          </label>

          {pipelineData[e]?.Data?.map((item, index) => (
            <Alert
              key={index}
              severity={item.status === "SUCCESS" ? "success" :  item.status ==="IN_PROGRESS" ? "warning" :"error"}
            >
              {item.name}
            </Alert>
          ))}
        </div>
      ))}
    </Drawer>
  );
}
