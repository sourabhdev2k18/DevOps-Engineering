import * as React from 'react';
import { extendTheme, styled } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BarChartIcon from '@mui/icons-material/BarChart';
import DescriptionIcon from '@mui/icons-material/Description';
import LayersIcon from '@mui/icons-material/Layers';
import { AppProvider, Navigation, Router } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import { PageContainer } from '@toolpad/core/PageContainer';
import Grid from '@mui/material/Grid2';
import { jsx } from 'react/jsx-runtime';
import {
  gcpMigIcon,
  gcpGarIcon,
} from "../../utils/constant";
const NAVIGATION = [
  {
    kind: 'header',
    title: 'Main items',
  },
  {
    segment: 'dashboard',
    title: 'Dashboard',
    icon: <DashboardIcon />,
  },
  {
    segment: 'orders',
    title: 'Orders',
    icon: <ShoppingCartIcon />,
  },
  {
    kind: 'divider',
  },
  {
    kind: 'header',
    title: 'Analytics',
  },
  {
    segment: 'reports',
    title: 'Reports',
    icon: <BarChartIcon />,
    children: [
      {
        segment: 'sales',
        title: 'Sales',
        icon: <DescriptionIcon />,
      },
      {
        segment: 'traffic',
        title: 'Traffic',
        icon: <DescriptionIcon />,
      },
    ],
  },
  {
    segment: 'integrations',
    title: 'Integrations',
    icon: <LayersIcon />,
  },
];

const demoTheme = extendTheme({
  colorSchemes: { light: true, dark: true },
  colorSchemeSelector: 'class',
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 600,
      lg: 1200,
      xl: 1536,
    },
  },
});

function useDemoRouter(initialPath) {
  const [pathname, setPathname] = React.useState(initialPath);

  const router = React.useMemo(() => {
    return {
      pathname,
      searchParams: new URLSearchParams(),
      navigate: (path) => setPathname(String(path)),
    };
  }, [pathname]);

  return router;
}

const Skeleton = styled('div')(({ theme, height }) => ({
  backgroundColor: theme.palette.action.hover,
  borderRadius: theme.shape.borderRadius,
  height,
  content: '" "',
}));

export default function DashboardLayoutBasic(props) {
  const { window } = props;

  const router = useDemoRouter('/dashboard');

  // Remove this const when copying and pasting into your project.
  const demoWindow = window ? window() : undefined;

  return (
    <AppProvider
      navigation={NAVIGATION}
      router={router}
      theme={demoTheme}
      window={demoWindow}
    >
      <DashboardLayout>
        <PageContainer>
          <Grid container spacing={1}>
            <Grid size={5} />
            <Grid size={12}>
              <Skeleton height={14} />
            </Grid>
            <Grid size={12}>
              <Skeleton height={14} />
            </Grid>
            <Grid size={4}>
              <Skeleton height={100} />
            </Grid>
            <Grid size={8}>
              <Skeleton height={100} />
            </Grid>

            <Grid size={12}>
              <Skeleton height={150} />
            </Grid>
            <Grid size={12}>
              <Skeleton height={14} />
            </Grid>

            <Grid size={3}>
              <Skeleton height={100} />
            </Grid>
            <Grid size={3}>
              <Skeleton height={100} />
            </Grid>
            <Grid size={3}>
              <Skeleton height={100} />
            </Grid>
            <Grid size={3}>
              <Skeleton height={100} />
            </Grid>
          </Grid>
        </PageContainer>
      </DashboardLayout>
    </AppProvider>
  );
}






// super admin page
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  IconButton,
  Drawer,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  List,
  CssBaseline,
  Card,
  CardActionArea,
  CardContent,
  Checkbox,
  Button,
} from "@mui/material";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";

const drawerWidth = 240;
const CloudProvider = () => {
  const navigate = useNavigate();

  const cloudProviders = [
    {
      name: "Google Cloud",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg",
    },
    {
      name: "AWS",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    },
    {
      name: "Azure",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg",
    },
  ];

  const [selectedProviders, setSelectedProviders] = useState([]);

  const handleSelect = (name) => {
    setSelectedProviders((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };
  return (
    <>
      <AppBar
        position="static"
        sx={{ backgroundColor: "#3f51b5", padding: "4px 16px" }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Left Section: Logo and Platform Name */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component="img"
              src="https://via.placeholder.com/40" // Replace with actual logo URL
              alt="Logo"
              sx={{
                width: 40,
                height: 40,
                borderRadius: "8px",
                backgroundColor: "white",
                padding: "4px",
                marginRight: 1,
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: "bold", color: "#fff" }}>
                iSERP
            </Typography>
          </Box>

          {/* Center Section: Welcome Message */}
          <Typography variant="body1" sx={{ color: "#fff", fontSize: "16px" }}>
            Welcome back, <strong>Harshal</strong> |{" "}
            <span style={{ opacity: 0.7 }}>Last login, 24th Feb 2025</span>
          </Typography>

          {/* Right Section: Settings, Notifications, User Avatar */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton color="inherit">
              <SettingsIcon />
            </IconButton>
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Avatar src="https://via.placeholder.com/40" />{" "}
              {/* Replace with actual image */}
              <Typography variant="caption" sx={{ color: "#fff" }}>
                Harshal Sant
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "#fff", opacity: 0.8 }}
              >
                Super Admin
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <div>
        <Box
          sx={{
            display: "flex",
            maxHeight: "20px",
            "background-color": "#F2F5FA",
          }}
        >
          <CssBaseline />
          <AppBar
            position="fixed"
            sx={{
              width: `calc(100% - ${drawerWidth}px)`,
              ml: `${drawerWidth}px`,
            }}
          ></AppBar>
          <Drawer
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              "& .MuiDrawer-paper": {
                width: drawerWidth,
                boxSizing: "border-box",
                top: "13%",
              },
            }}
            variant="permanent"
            anchor="left"
          >
            <Toolbar />

            <List>
              {[
                "Cloud Providers",
                "Service Catalog",
                "Department Mangement",
                "Cost & Resource",
              ].map((text, index) => (
                <ListItem key={text} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>
                      {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                    </ListItemIcon>

                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
            <List>
              {/* Other navigation items */}
              <ListItem button onClick={() => navigate("/")}>
                <ListItemText primary="Logout" />
              </ListItem>
            </List>
          </Drawer>
        </Box>
      </div>

      <Box
        sx={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          textAlign: "center",
          width: "1226px",
          height: "506px",
          boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
          position: "relative",
          left: "272px",
          top: "25px",
        }}
      >
        <Typography
          variant="h6"
          sx={{ marginBottom: "16px", position: "relative", top: "70px" }}
        >
          Please select your own cloud provider
        </Typography>
        {/* internal boxes */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "35px",
            position: "relative",
            top: "100px",
          }}
        >
          {cloudProviders.map((provider) => (
            <Box key={provider.name} sx={{ textAlign: "center" }}>
              <Card
                sx={{
                  width: 120,
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
                  border: selectedProviders.includes(provider.name)
                    ? "2px solid #1976d2"
                    : "none",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
                onClick={() => handleSelect(provider.name)}
              >
                <CardActionArea>
                  <CardContent>
                    <img src={provider.image} alt={provider.name} width="60" />
                  </CardContent>
                </CardActionArea>
              </Card>
              <Checkbox
                checked={selectedProviders.includes(provider.name)}
                onChange={() => handleSelect(provider.name)}
              />
            </Box>
          ))}
        </Box>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-evenly",
            marginTop: "24px",
            position: "relative",
            top: "189px",
          }}
        >
          <Button variant="outlined">Cancel</Button>
          <Button
            variant="contained"
            color="primary"
            disabled={selectedProviders.length === 0}
          >
            Save
          </Button>
        </Box>
      </Box>

      <Footer />
    </>
  );
};

export default CloudProvider;
===========================


    // <List>
    //   {["Cloud Providers", "Service Catalog", "Department Management", "Cost & Resource"].map(
    //     (text, index) => (
    //       <ListItem key={text} disablePadding>
    //         <ListItemButton>
    //           <ListItemIcon>{index % 2 === 0 ? <InboxIcon /> : <MailIcon />}</ListItemIcon>
    //           <ListItemText primary={text} />
    //         </ListItemButton>
    //       </ListItem>
    //     )
    //   )}
    //   <ListItem button onClick={() => navigate("/")}>
    //     <ListItemText primary="Logout" />
    //   </ListItem>
    // </List>

    ====================

    <ListItem disablePadding onClick={handleSideBarMenuSelect}>
    <ListItemButton>
      <ListItemIcon>
        <img src="./cloudProviderIcon.png" />
      </ListItemIcon>
      <ListItemText primary="Cloud Providers" />
    </ListItemButton>
  </ListItem>

  {/* Service Catalog - Expandable */}
  <ListItem disablePadding>
    <ListItemButton onClick={toggleServiceCatalog}>
      <ListItemIcon>
        <img src="./serviceCatalogIcon.png" />
      </ListItemIcon>
      <ListItemText primary="Service Catalog" />
    </ListItemButton>
  </ListItem>

  {/* Service Catalog Sub-items */}
  {isServiceCatalogOpen && (
    <List sx={{ pl: 4 }}>
      <ListItem
        disablePadding
        onClick={() => handleSideBarMenuSelect("Container")}
      >
        <ListItemButton>
          <ListItemIcon>
            <img src="./containerIcon.png" />
          </ListItemIcon>
          <ListItemText primary="Container" />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        onClick={() => handleSideBarMenuSelect("Compute")}
      >
        <ListItemButton>
          <ListItemIcon>
            <img src="./computeIcon.png" />
          </ListItemIcon>
          <ListItemText primary="Compute" />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        onClick={() => handleSideBarMenuSelect("Storage")}
      >
        <ListItemButton>
          <ListItemIcon>
            <img src="./storageIcon.png" />
          </ListItemIcon>
          <ListItemText primary="Storage" />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        onClick={() => handleSideBarMenuSelect("Network")}
      >
        <ListItemButton>
          <ListItemIcon>
            <img src="./networkingIcon.png" />
          </ListItemIcon>
          <ListItemText primary="Network" />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        onClick={() => handleSideBarMenuSelect("Database")}
      >
        <ListItemButton>
          <ListItemIcon>
            <img src="./databaseIcon.png" />
          </ListItemIcon>
          <ListItemText primary="Database" />
        </ListItemButton>
      </ListItem>
    </List>
  )}

  {/* Other Menu Items */}
  <ListItem disablePadding>
    <ListItemButton>
      <ListItemIcon>
        <img src="./deptManagementIcon.png" />
      </ListItemIcon>
      <ListItemText primary="Department Management" />
    </ListItemButton>
  </ListItem>

  <ListItem disablePadding>
    <ListItemButton>
      <ListItemIcon>
        <img src="./costResourceIcon.png" />
      </ListItemIcon>
      <ListItemText primary="Cost & Resource" />
    </ListItemButton>
  </ListItem>

  {/* Logout */}
  <ListItem disablePadding onClick={() => navigate("/login")}>
    <ListItemButton>
      <ListItemIcon>
        <img src="./logoutIcon.png" />
      </ListItemIcon>
      <ListItemText primary="LOGOUT" />
    </ListItemButton>
  </ListItem>



============================

cloud compinet.jsx

import {
  Toolbar,
  Typography,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Checkbox,
  Button,
  Grid,
  Alert,
} from "@mui/material";

import React, { useState } from "react";

import {
  configureCloudProvider,
  pollBuildStagesStatus,
  getBuildUrl,
  createServiceAllowedAccess,
} from "../api/index";

export default function CloudComponent({
  // isMobile,
  cloudProviders,
  selectedProviders,
  handleSelect,
  selectedMenu,
  buttonName,
  // handleButtonAction,
  // isPipelineTrigger,
  setSelectedMenu,
  setQueueUrl,
  runningInfra,
  cloudPro,
}) {
  // const [queueUrl, setQueueUrl] = useState("");
  // const [value, setValue] = useState(0);
  // const [pipelineData, setPipelineData] = useState({});

  // const [isPullBuildSatge, setIsPullBuildStage] = useState("");

  // const [selectedProviders, setSelectedProviders] = useState([]);
  const [isPipelineTrigger, setIsPipelineTrigger] = useState(undefined);

  // async function handleButtonAction(e) {
  //   if (e === "Next") {
  //     setSelectedMenu("Container");
  //   } else if (e === "Submit") {
  //     console.log("pipeline trigger for infrastructure provisioning ");
  //     const token = sessionStorage.getItem("accessToken");
  //     try {
  //       let reqBody;
  //       if (selectedMenu === "Container") {
  //         reqBody = {
  //           pipelineName: "Create GCP Cluster",
  //           clusterName: "first-cluster",
  //           nodePoolName: "first-node-pool",
  //           nodePoolSize: 1,
  //         };
  //       } else if (selectedMenu === "Compute") {
  //         reqBody = {
  //           pipelineName: "Create GCP Vms",
  //           machineType: "e2-micro",
  //           vmName: "vm1-name",
  //         };
  //       } else if (selectedMenu === "Storage") {
  //         reqBody = {
  //           pipelineName: "Create GCP Storage",
  //           bucketName: "my-unique-bucket",
  //           regionName: "us-central1",
  //         };
  //       } else if (selectedMenu === "Network") {
  //         reqBody = {
  //           pipelineName: "Create GCP Networking",
  //           vpcName: "my-custom-vpc",
  //           subnetName: "my-custom-subnet",
  //           regionName: "us-central1",
  //         };
  //       } else if (selectedMenu === "Database") {
  //         reqBody = {
  //           pipelineName: "Create GCP Database",
  //         };
  //       }
  //       const res = await configureCloudProvider(token, reqBody);
  //       console.log("res=====", res);

  //       if (res.status == 200) {
  //         setIsPipelineTrigger(true);
  //         setQueueUrl((prev) => ({
  //           ...prev,
  //           [selectedMenu]: res.data.queueUrl,
  //         }));
  //       }
  //     } catch (e) {
  //       setIsPipelineTrigger(false);
  //     }
  //   }
  // }

  // function handleInternal(name) {
  //   setCloudPro((prev) => [...prev, name]);
  // }

  async function handleButtonAction(e) {
    if (e === "Next") {
      setSelectedMenu("Container");
      console.log("selectedProviders==========", selectedProviders);
    } else {
      console.log("handleButtonAction ====", selectedMenu);
      const token = sessionStorage.getItem("accessToken");
      const reqBody = {
        GCP: { serviceTypes: selectedMenu, services: selectedProviders },
      };

      const res = await createServiceAllowedAccess(token, reqBody);
      console.log("createServiceAllowedAccess========", res);
    }
  }

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 1,
        // marginLeft: isMobile ? 0 : `${drawerWidth}px`,
        // width: isMobile ? "100%" : `calc(100% - ${20}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "118px",
        marginLeft: "69px",
        maxWidth: "1171px",
        borderRadius: "12px",
        boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
      }}
    >
      <Toolbar />
      {/* cloud storage text */}
      {selectedMenu === "Cloud Providers" && (
        <Typography
          variant="h6"
          sx={{ marginBottom: "59px", textAlign: "center" }}
        >
          Please select your own cloud provider
        </Typography>
      )}
      {/* Cloud Provider Cards - Responsive */}
      <Grid container spacing={2} justifyContent="center">
        {cloudProviders.map((provider) => {

          if (selectedMenu !== "Cloud Providers") {
            if (cloudPro.includes(provider?.cloudProviderType)) {
              return (
                <Grid item xs={2} sm={2} md={2} key={provider.name}>
                  <Box sx={{ textAlign: "center" }}>
                    <Card
                      sx={{
                        width: "100%",
                        maxWidth: 150,
                        height: 120,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "12px",
                        boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
                        border: selectedProviders.includes(provider.name)
                          ? "2px solid #1976d2"
                          : "none",
                        cursor: "pointer",
                        transition: "0.3s",
                        mt: 1,
                      }}
                      onClick={() => handleSelect(provider.name)}
                    >
                      <CardActionArea>
                        <CardContent>
                          <img
                            src={provider.image}
                            alt={provider.name}
                            width="60"
                          />
                        </CardContent>
                        <label>{provider.name}</label>
                      </CardActionArea>
                    </Card>

                    <Checkbox
                      sx={{ right: "80px", color: "#B4B7BC" }}
                      checked={selectedProviders.includes(provider.name)}
                      onChange={() => handleSelect(provider.name)}
                    />
                  </Box>
                </Grid>
              );
            }
         
          }else{
            return (
              <Grid item xs={2} sm={2} md={2} key={provider.name}>
                <Box sx={{ textAlign: "center" }}>
                  <Card
                    sx={{
                      width: "100%",
                      maxWidth: 150,
                      height: 120,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "12px",
                      boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
                      border: selectedProviders.includes(provider.name)
                        ? "2px solid #1976d2"
                        : "none",
                      cursor: "pointer",
                      transition: "0.3s",
                      mt: 1,
                    }}
                    onClick={() => handleSelect(provider.name)}
                  >
                    <CardActionArea>
                      <CardContent>
                        <img
                          src={provider.image}
                          alt={provider.name}
                          width="60"
                        />
                      </CardContent>
                      <label>{provider.name}</label>
                    </CardActionArea>
                  </Card>

                  <Checkbox
                    sx={{ right: "80px", color: "#B4B7BC" }}
                    checked={selectedProviders.includes(provider.name)}
                    onChange={() => handleSelect(provider.name)}
                  />
                </Box>
              </Grid>
            );
          }
        })}
      </Grid>
      {isPipelineTrigger === true && selectedMenu !== "Cloud Providers" && (
        <Alert severity="success" sx={{ position: "relative" }}>
          Pipeline triggered Successfully.
        </Alert>
      )}
      {isPipelineTrigger === false && selectedMenu !== "Cloud Providers" && (
        <Alert severity="error" sx={{ position: "relative" }}>
          Failed To Trigger Pipeline.
        </Alert>
      )}
      {console.log("cloudPro--------------", cloudPro)}
      {/* Buttons */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 10 }}>
        <Button variant="outlined" color="#86889C">
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          disabled={
            selectedProviders.length === 0 ||
            runningInfra[selectedMenu] === "IN_PROGRESS"
          }
          onClick={() => handleButtonAction(buttonName)}
        >
          {buttonName}
        </Button>
      </Box>
      {runningInfra[selectedMenu] === "IN_PROGRESS" && (
        <Alert severity="error" sx={{ position: "relative", top: "20px" }}>
          Wait for sometime current pipeline is running !
        </Alert>
      )}
    </Box>
  );
}



=======================================
   // const handleButtonAction = async (e) => {
    //   if (e === "Next") {
    //     setSelectedMenu("Container");
    //   } else {
    //     const token = sessionStorage.getItem("accessToken");
    //     const reqBody = {
    //       GCP: { serviceTypes: selectedMenu, services: selectedProviders },
    //     };
  
    //     try {
    //       const res = await createServiceAllowedAccess(token, reqBody);
    //       setIsPipelineTrigger(res.status === 200);
    //     } catch {
    //       setIsPipelineTrigger(false);
    //     }
    //   }
    // };

    // const handleButtonAction =(buttonName)=>{
    //   handleSubmitButtonAction(buttonName);

    // }

    ======================================
    import React, { useEffect, useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  IconButton,
  Drawer,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  List,
  CssBaseline,
  useMediaQuery,
  useTheme,
  Tabs,
  Tab,
  Alert,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import CloudComponent from "../../components/CloudComponent";
import Footer from "../../components/Footer";
import Notification from "../../components/Notification";
import {
  configureCloudProvider,
  pollBuildStagesStatus,
  getBuildUrl,
} from "../../api/index";

const drawerWidth = 240;

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProviders, setSelectedProviders] = useState([]);
  const [isServiceCatalogOpen, setServiceCatalogOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("Cloud Providers");
  const [isPipelineTrigger, setIsPipelineTrigger] = useState(undefined);
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false); // State to control drawer

  const [pipelineData, setPipelineData] = useState({});

  const [queueUrl, setQueueUrl] = useState({
    Container: null,
    Compute: null,
    Storage: null,
    Network: null,
    Database: null,
  });

  const [buildStages, setBuildStages] = useState({
    Container: null,
    Compute: null,
    Storage: null,
    Network: null,
    Database: null,
  });

  // const [isOpenRightDrawer, setIsOpenRightDrawer] = useState(false);

  const [runningInfra, setRunningInfra] = useState({
    Container: null,
    Compute: null,
    Storage: null,
    Network: null,
    Database: null,
  });

  const toggleDrawer = (status) => () => {
    console.log("buton called");
    setOpen(status);
  };

  const intervalRefs = {
    Container: useRef(null),
    Compute: useRef(null),
    Storage: useRef(null),
    Network: useRef(null),
    Database: useRef(null),
  };

  const startPollingBuildUrl = (key) => {
    if (!queueUrl[key]) return; // Skip if queue URL is empty

    console.log(`startPollingBuildUrl started for ${key}:`, queueUrl);
    const token = sessionStorage.getItem("accessToken");

    const fetchBuildUrl = async () => {
      try {
        const buildUrlRes = await getBuildUrl(queueUrl[key], token);
        let buildUrl = "";

        if (buildUrlRes.status === 200 && buildUrlRes?.data?.executable) {
          buildUrl = buildUrlRes.data.executable.url;
        }

        if (buildUrl) {
          clearInterval(intervalRefs[key].current);
          setBuildStages((prev) => ({ ...prev, [key]: buildUrl }));
        }

        console.log(`Result for buildUrlRes ===========${key}:`, buildUrl);
      } catch (error) {
        console.error(`Error fetching build status for ${key}:`, error);
      }
    };

    fetchBuildUrl(); // Immediate call

    if (intervalRefs[key].current) {
      clearInterval(intervalRefs[key].current); // Clear previous interval
    }

    intervalRefs[key].current = setInterval(fetchBuildUrl, 5000); // Start polling
  };

  useEffect(() => {
    startPollingBuildUrl("Container");
    return () => clearInterval(intervalRefs.Container.current);
  }, [queueUrl.Container]);

  useEffect(() => {
    startPollingBuildUrl("Compute");
    return () => clearInterval(intervalRefs.Compute.current);
  }, [queueUrl.Compute]);

  useEffect(() => {
    startPollingBuildUrl("Storage");
    return () => clearInterval(intervalRefs.Storage.current);
  }, [queueUrl.Storage]);

  useEffect(() => {
    startPollingBuildUrl("Network");
    return () => clearInterval(intervalRefs.Network.current);
  }, [queueUrl.Network]);

  useEffect(() => {
    startPollingBuildUrl("Database");
    return () => clearInterval(intervalRefs.Database.current);
  }, [queueUrl.Database]);

  const buildStageIntervalRefs = {
    Container: useRef(null),
    Compute: useRef(null),
    Storage: useRef(null),
    Network: useRef(null),
    Database: useRef(null),
  };

  const startPollingBuildStageStatus = (key) => {
    if (!buildStages[key]) return; // Skip if queue URL is empty

    console.log(
      `startPollingBuildStageStatus started for ${key}:`,
      buildStages[key]
    );

    setRunningInfra((prev) => ({
      ...prev,
      [key]: "IN_PROGRESS",
    }));

    const fetchBuildStageStatus = async () => {
      if (!buildStages[key]) return;

      const token = sessionStorage.getItem("accessToken");

      try {
        console.log(`${key} buildStages==URL==`, buildStages[key]);
        const pollBuildStagesRes = await pollBuildStagesStatus(
          buildStages[key],
          token
        );

        if (pollBuildStagesRes.status === 200) {
          console.log(`data===pollBuildStagesRes== ${key}`, pollBuildStagesRes);

          const { stages, status: pipelineStatus } = pollBuildStagesRes.data;

          const data = stages.map((e) => ({
            name: e.name,
            status: e.status,
          }));
          console.log(`pipelineStatus ====${key}====`, pipelineStatus);
          if (pipelineStatus === "FAILED" || pipelineStatus === "COMPLETED") {
            clearInterval(buildStageIntervalRefs[key].current); // Stop polling if failed or completed

            setRunningInfra((prev) => ({
              ...prev,
              [key]: pipelineStatus,
            }));
          }

          setPipelineData((prev) => ({
            ...prev,
            [key]: { Data: data, pipelineStatus },
          }));

          console.log(`data==== startPollingBuildStageStatus=====${key}`, data);
        }
      } catch (error) {
        console.error(`Error fetching build stages status for ${key}:`, error);
      }
    };

    fetchBuildStageStatus(); // Immediate call

    if (buildStageIntervalRefs[key].current) {
      clearInterval(buildStageIntervalRefs[key].current); // Clear previous interval
    }

    buildStageIntervalRefs[key].current = setInterval(
      fetchBuildStageStatus,
      5000
    ); // Start polling
  };

  useEffect(() => {
    startPollingBuildStageStatus("Container");
    return () => clearInterval(buildStageIntervalRefs.Container.current);
  }, [buildStages.Container]);

  useEffect(() => {
    startPollingBuildStageStatus("Compute");
    return () => clearInterval(buildStageIntervalRefs.Compute.current);
  }, [buildStages.Compute]);

  useEffect(() => {
    startPollingBuildStageStatus("Storage");
    return () => clearInterval(buildStageIntervalRefs.Storage.current);
  }, [buildStages.Storage]);

  useEffect(() => {
    startPollingBuildStageStatus("Network");
    return () => clearInterval(buildStageIntervalRefs.Network.current);
  }, [buildStages.Network]);

  useEffect(() => {
    startPollingBuildStageStatus("Database");
    return () => clearInterval(buildStageIntervalRefs.Database.current);
  }, [buildStages.Database]);

  const handleChange = (event, newValue) => {
    console.log("event ====", event);
    console.log("new value ===", newValue);
    setValue(newValue);
  };

  const [cloudPro, setCloudPro] = useState(["GCP"]);

  const toggleServiceCatalog = () => {
    setServiceCatalogOpen((prev) => !prev);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSelect = (name) => {
    console.log("name ========", name);

    setSelectedProviders((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );

    if (selectedMenu === "Cloud Providers") {
      setCloudPro((prev) =>
        prev.includes(name)
          ? prev.filter((item) => item !== name)
          : [...prev, name]
      );
    }
  };

  function handleSideBarMenuSelect(selectedMenuName) {
    if (selectedMenuName === "LOGOUT") {
      navigate("/super-admin-login");
    }
    console.log("Left side bar Menu Button Clicked ", selectedMenuName);
    setSelectedMenu(selectedMenuName);
    setIsPipelineTrigger(undefined);
    setSelectedProviders([]);
    if (selectedMenu === "Cloud Providers") {
      setCloudPro([]);
    }
  }

  const cloudProviders = [
    {
      name: "GCP",
      image: "./googleCloudProvider.png",
    },
    {
      name: "AWS",
      image: "./awsCloudProvider.png",
    },
    {
      name: "Azure",
      image: "./azureCloudProvider.png",
    },
  ];

  const container = [
    {
      name: "Amazon EKS",
      image: "./EKs.png",
      cloudProviderType: "AWS",
    },
    {
      name: "AWS ECR",
      image: "./ECR.png",
      cloudProviderType: "AWS",
    },
    {
      name: "GKE",
      image: "./GKE.png",
      cloudProviderType: "GCP",
    },
    {
      name: "GCP GAR",
      image: gcpGarIcon,
      cloudProviderType: "GCP",
    },
  ];

  const compute = [
    {
      name: "EC2",
      image: "./EC2.png",
      cloudProviderType: "AWS",
    },
    {
      name: "AWS ECS Fargate",
      image: "./ECS.png",
      cloudProviderType: "AWS",
    },
    {
      name: "Compute Engine",
      image: "./computeEngine.png",
      cloudProviderType: "GCP",
    },
    {
      name: "Cloud Run",
      image: "./cloudRun.png",
      cloudProviderType: "GCP",
    },
    {
      name: "GCP MIG",
      image: gcpMigIcon,
      cloudProviderType: "GCP",
    },
    {
      name: "Lambda",
      image: "./lambda.png",
      cloudProviderType: "AWS",
    },
    {
      name: "Cloud Function",
      image: "./cloudFunction.png",
      cloudProviderType: "GCP",
    },
  ];

  const storage = [
    {
      name: "S3",
      image: "./s3.png",
      cloudProviderType: "AWS",
    },
    {
      name: "cloud Storage",
      image: "./gcpStorage.png",
      cloudProviderType: "GCP",
    },
  ];

  const network = [
    {
      name: "Amazon VPC",
      image: "./awsVpc.png",
      cloudProviderType: "AWS",
    },
    {
      name: "CloudFront (CDN)",
      image: "./cloudFront.png",
      cloudProviderType: "AWS",
    },
    {
      name: "Google VPC",
      image: "./googleVpc.png",
      cloudProviderType: "GCP",
    },
  ];

  const database = [
    {
      name: "RDS",
      image: "./RDS.png",
      cloudProviderType: "AWS",
    },
    {
      name: "Google Cloud SQL",
      image: "./gcpSql.png",
      cloudProviderType: "GCP",
    },
  ];

  const sideBarMenus = [
    { icon: "./cloudProviderIcon.png", name: "Cloud Providers" },
    {
      icon: "./serviceCatalogIcon.png",
      name: "Service Catalog",
      subMenus: [
        { icon: "./containerIcon.png", name: "Container", order: 0 },
        { icon: "./computeIcon.png", name: "Compute", order: 1 },
        { icon: "./storageIcon.png", name: "Storage", order: 2 },
        { icon: "./networkingIcon.png", name: "Network", order: 3 },
        { icon: "./databaseIcon.png", name: "Database", order: 4 },
      ],
    },
    { icon: "./deptManagementIcon.png", name: "Department Mangement" },
    { icon: "./costResourceIcon.png", name: "Cost & Resource" },
    { icon: "./logoutIcon.png", name: "LOGOUT" },
  ];

  const drawer = (
    <List>
      {sideBarMenus.map((sideBarMenu, menuIndex) => {
        if (sideBarMenu?.subMenus?.length) {
          return (
            <React.Fragment key={sideBarMenu.name || menuIndex}>
              <ListItem
                disablePadding
                key={sideBarMenu.name || menuIndex}
                onClick={() =>
                  handleSideBarMenuSelect(sideBarMenu?.subMenus[0].name)
                }
              >
                <ListItemButton onClick={toggleServiceCatalog}>
                  <ListItemIcon>
                    <img src={sideBarMenu.icon} />
                  </ListItemIcon>
                  <ListItemText primary={sideBarMenu.name} />
                </ListItemButton>
              </ListItem>

              {isServiceCatalogOpen && (
                <List sx={{ pl: 4 }}>
                  {sideBarMenu?.subMenus.map((subMenu, subIndex) => (
                    <ListItem
                      key={subMenu.name || subIndex}
                      disablePadding
                      onClick={() => handleSideBarMenuSelect(subMenu.name)}
                    >
                      <ListItemButton>
                        <ListItemIcon>
                          <img src={subMenu.icon} />
                        </ListItemIcon>
                        <ListItemText primary={subMenu.name} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              )}
            </React.Fragment>
          );
        }
        return (
          <ListItem
            disablePadding
            key={sideBarMenu.name || menuIndex}
            onClick={() => handleSideBarMenuSelect(sideBarMenu.name)}
          >
            <ListItemButton>
              <ListItemIcon>
                <img src={sideBarMenu.icon} />
              </ListItemIcon>
              <ListItemText primary={sideBarMenu.name} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );

  return (
    <div style={{ width: "100vw", height: "92vh" }}>
      <CssBaseline />
      {/* AppBar - Responsive */}
      <AppBar
        position="relative"
        sx={{ backgroundColor: "#4368C1", padding: "4px 16px" }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {isMobile && (
            <IconButton color="inherit" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          )}

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component="img"
              src="./superAdminLogo.png"
              alt="Logo"
              sx={{
                width: 40,
                height: 40,
                borderRadius: "8px",
                backgroundColor: "white",
                padding: "4px",
                marginRight: 1,
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: "bold", color: "#fff" }}>
              iSERP
            </Typography>
          </Box>

          {!isMobile && (
            <Typography
              variant="body1"
              sx={{ color: "#fff", fontSize: "16px" }}
            >
              Welcome back, <strong>Harshal</strong> |{" "}
              <span style={{ opacity: 0.7 }}>
                Last login, {new Date().toDateString()}
              </span>
            </Typography>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <IconButton color="inherit">
              <SettingsIcon />
            </IconButton>
            <IconButton color="inherit">
              <NotificationsIcon onClick={toggleDrawer(true)} />
            </IconButton>
            <Avatar src="https://via.placeholder.com/40" />
            <Typography
              variant="body1"
              sx={{ color: "#fff", fontSize: "16px" }}
            >
              Super Admin
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Tabs   */}
      {selectedMenu !== "Cloud Providers" && (
        <Box
          sx={{
            width: "77%",
            position: "absolute",
            left: "300px",
            backgroundColor: "#F2F5FA",
            top: "100px",
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              textColor="#86889C"
              indicatorColor="secondary"
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab label="Container" />
              <Tab label="Compute" />
              <Tab label="Storage" />
              <Tab label="Network" />
              <Tab label="Database" />
            </Tabs>
          </Box>
        </Box>
      )}
      {/* Tabs content */}
      {selectedMenu !== "Cloud Providers" && (
        <Box
          sx={{
            width: "77%",
            position: "absolute",
            left: "300px",
            top: "150px",
            marginBottom: "20px",
          }}
        >
          <Typography>
            Lightweight, portable, and scalable runtime for applications and
            microservices.You can select below option.{" "}
          </Typography>
        </Box>
      )}

      {/* Sidebar Drawer - Responsive */}
      <Box sx={{ height: "100%", display: "flex" }}>
        <Drawer
          anchor="left"
          variant={isMobile ? "temporary" : "permanent"}
          open={isMobile ? mobileOpen : true}
          onClose={handleDrawerToggle}
          sx={{
            width: isMobile ? "auto" : drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              // position: "relative",
              // border: "1px solid green",
              height: "100vh",
              top: "10.5%",
              backgroundColor: "#F2F5FA",
            },
          }}
        >
          <Toolbar />
          {drawer}
        </Drawer>

        {/* Notification Drawer */}

        <Notification
          toggleDrawer={toggleDrawer}
          pipelineData={pipelineData}
          open={open}
        />

        {/* Main Content */}
        {selectedMenu === "Cloud Providers" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={cloudProviders}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            buttonName="Next"
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            setSelectedMenu={setSelectedMenu}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}

        {selectedMenu === "Container" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={container}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            buttonName="Submit"
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            setQueueUrl={setQueueUrl}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}

        {selectedMenu === "Compute" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={compute}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            buttonName="Submit"
            setQueueUrl={setQueueUrl}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}

        {selectedMenu === "Storage" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={storage}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            buttonName="Submit"
            setQueueUrl={setQueueUrl}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}

        {selectedMenu === "Network" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={network}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            buttonName="Submit"
            setQueueUrl={setQueueUrl}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}

        {selectedMenu === "Database" && (
          <CloudComponent
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudProviders={database}
            selectedProviders={selectedProviders}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            // handleButtonAction={handleButtonAction}
            isPipelineTrigger={isPipelineTrigger}
            buttonName="Submit"
            setQueueUrl={setQueueUrl}
            runningInfra={runningInfra}
            cloudPro={cloudPro}
          />
        )}
      </Box>

      {/* Footer  */}
      <Footer />
    </div>
  );
};

export default SuperAdminDashboard;
===============
// async function handleButtonAction(e) {
  //   if (e === "Next") {
  //     setSelectedMenu("Container");
  //     console.log("selectedProviders==========", selectedProviders);
  //   } else {
  //     console.log("handleButtonAction ====", selectedMenu);
  //     const token = sessionStorage.getItem("accessToken");
  //     const reqBody = {
  //       GCP: { serviceTypes: selectedMenu, services: selectedProviders },
  //     };

  //     const res = await createServiceAllowedAccess(token, reqBody);
  //     console.log("createServiceAllowedAccess========", res);
  //   }
  // }