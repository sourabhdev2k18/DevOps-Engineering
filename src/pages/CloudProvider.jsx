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
import CloudComponent from "../components/CloudComponent";
import Footer from "../components/Footer";
import Notification from "../components/Notification";
import {
  configureCloudProvider,
  pollBuildStagesStatus,
  getBuildUrl,
} from "../api/index";
import {
  azure_aks,
  azure_sql,
  azure_storage,
  azure_vm,
  gcpMigIcon,
  azure_vnet,
  ECSIcon,
  ECRIcon,
  cloudFrontIcon,
  gcpGarIcon,
} from "../../utils/constant";
const drawerWidth = 240;

const CloudProvider = () => {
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
      image: ECRIcon,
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
    {
      name: "AKS",
      image: azure_aks,
      cloudProviderType: "Azure",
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
      image: ECSIcon,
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
      name: "Lambda",
      image: "./lambda.png",
      cloudProviderType: "AWS",
    },
    {
      name: "Cloud Function",
      image: "./cloudFunction.png",
      cloudProviderType: "GCP",
    },
    {
      name: "GCP MIG",
      image: gcpMigIcon,
      cloudProviderType: "GCP",
    },
    {
      name: "Virtual Machine",
      image: azure_vm,
      cloudProviderType: "Azure",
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
    {
      name: "Blob Storage",
      image: azure_storage,
      cloudProviderType: "Azure",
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
      image: cloudFrontIcon,
      cloudProviderType: "AWS",
    },
    {
      name: "Google VPC",
      image: "./googleVpc.png",
      cloudProviderType: "GCP",
    },
    {
      name: "VNET",
      image: azure_vnet,
      cloudProviderType: "Azure",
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
    {
      name: "Azure SQL",
      image: azure_sql,
      cloudProviderType: "Azure",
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
              Harshal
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

export default CloudProvider;
