import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  IconButton,
  Drawer,
  Tooltip,
  Popover,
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
  SvgIcon,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
const drawerWidth = 240;
const miniDrawerWidth = 60;
import HelpCenter from "@mui/icons-material/HelpCenter";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import CloudServicesCard from "../../components/CloudServicesCard";
import Footer from "../../components/Footer";
import { getServiceAllowedAccess } from "../../api/index";
import GitHubIcon from "@mui/icons-material/GitHub";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import {
  logoutIcon,
  EKS,
  GKE,
  EC2,
  computeEngine,
  cloudRun,
  lambda,
  cloudFunction,
  s3,
  cloudStorage,
  awsVpc,
  googleVpc,
  RDS,
  gcpSql,
  idpLogo,
  adminApprovalIcon,
  monitorLogIcon,
  adminTaskDashIcon,
  resourceIcon,
  containerIcon,
  computeIcon,
  storageIcon,
  networkingIcon,
  databaseIcon,
  costIcon,
  googleCloudIcon,
  awsIcon,
  awsIcon2,
  cicdIcons,
  awsIcon3,
  adminIconColor,
  billingIcon,
  servicesIcon,
  cloudServiceProvider,
  logoutIconColor,
  intelliswiftLogo,
  developerIconColor,
  jenkinsLogo,
  githubLogo,
  gitlabLogo,
  idp_main_logo2,
  compute_Icon,
  storage_Icon,
  database_Icon,
  networking_Icon,
  container_Icon,
  azureCloudProvider,
  azure_aks,
  gcpGarIcon,
  azure_sql,
  azure_storage,
  azure_vm,
  azure_vnet,
  cloudFrontIcon,
  ECRIcon,
  ECSIcon,
  gcpMigIcon,
} from "../../utils/constant";

import { getAllowedServices } from "../../api/index";
import "./developerDashboard.module.css";
// import git from ''
import JenkinsPipelineDeployForm from "../cicd/JenkinsPipelineDeployForm.jsx";
import GitLabPipelineDeployForm from "../cicd/GitLabPipelineDeployForm.jsx";
import GitHubPipelineDeployForm from "../cicd/GitHubPipelineDeployForm.jsx";

import AwsJenkinsPipelineDeployForm from "../aws_cicd/AwsJenkinsPipelineDeployForm.jsx";
import AwsGitHubPipelineDeployForm from "../aws_cicd/AwsGitHubPipelineDeployForm.jsx";
import AwsGitLabPipelineDeployForm from "../aws_cicd/AwsGitLabPipelineDeployForm.jsx";

import { Dashboard } from "@mui/icons-material";

const DeveloperDashboard = () => {
  console.log("Developer Dashboard Page Render !");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSevices, setSelectedSevices] = useState([]);
  const [submenuAnchorEl, setSubmenuAnchorEl] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [miniDrawerOpen, setMiniDrawerOpen] = useState(true);
  const [submenuItems, setSubmenuItems] = useState([]);
  const [allowedAdminServices, setAllowedAdminServices] = useState([]);
  // const [isServiceCatalogOpen, setServiceCatalogOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("Container");
  // const [isPipelineTrigger, setIsPipelineTrigger] = useState(undefined);
  const [value, setValue] = useState(0);

  const [alertState, SetAlertState] = useState(undefined);

  // TODO - This wil come from DB
  const [selectedCloudProvider, SetSelectedCloudProvider] = useState([]);

  const [allowServices, SetAllowServices] = useState([]);

  useEffect(() => {
    async function fetchAllowedServices() {
      const token = sessionStorage.getItem("accessToken");
      const res = await getAllowedServices(token);
      console.log("fetchAllowedServices res ====3", res.data.services);
      setAllowedAdminServices(res.data.services); // Show only these in the catalog
    }
    fetchAllowedServices();
  }, []);

  const handleChange = (event, newValue) => {
    console.log("event ====", event);
    console.log("new value ===", newValue);
    setValue(newValue);
  };

  // const toggleServiceCatalog = () => {
  //   setServiceCatalogOpen((prev) => !prev);
  // };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSelect = async (name) => {
    console.log("developer dashboard ======handleSelect =====", name);
    setSelectedSevices((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  async function getAllowResouceList(selectedMenuName) {
    const token = sessionStorage.getItem("accessToken");
    try {
      const res = await getServiceAllowedAccess(token, {
        selectedMenu: selectedMenuName,
      });

      if (res && res.data.length) {
        // console.log(
        //   "res?.data[0]?.selectedServices=====",
        //   res?.data[0]?.selectedServices
        // );
        // allowedServices
        console.log(
          "res?.data[0]?.selectedServices",
          res?.data[0]?.selectedServices
        );
        SetAllowServices(res?.data[0]?.selectedServices);
      }
    } catch (err) {
      console.log("handleSideBarMenuSelect========", err);
    }
  }

  async function handleSideBarMenuSelect(selectedMenuName) {
    if (selectedMenuName === "Logout") {
      // navigate("/developer-login");
      navigate("/admin-login");
    }

    if (selectedMenuName === "Super Admin") {
      navigate("/super-admin-login");
    }

    if (selectedMenuName === "Admin") {
      navigate("/admin-login");
    }

    await getAllowResouceList(selectedMenuName);

    console.log("Left side bar Menu Button Clicked ", selectedMenuName);
    setSelectedMenu(selectedMenuName);
    SetAlertState(undefined);
    setSelectedSevices([]);

    // if (selectedMenu === "Cloud Providers") {
    //   SetSelectedCloudProvider([]);
    // }
  }

  const handleMiniSubMenuOpen = (anchorEl, subMenus) => {
    setSubmenuAnchorEl(anchorEl);
    setSubmenuItems(subMenus);
  };

  const handleMiniSubMenuClose = () => {
    setSubmenuAnchorEl(null);
    setSubmenuItems([]);
  };

  const toggleServiceCatalog = (menuName) => {
    console.log("name ========2", menuName);
    setOpenSubMenu((prev) => (prev === menuName ? null : menuName));
  };

  const handleMiniDrawerToggle = () => {
    setMiniDrawerOpen((prev) => !prev);
  };

  async function handleDeveloperSubmitButtonAction() {
    console.log("handleDeveloperSubmitButtonAction =======");

    const sideMenuMapping = {
      Container: "Compute",
      Compute: "Storage",
      Storage: "Network",
      Network: "Database",
    };

    try {
      setSelectedMenu(sideMenuMapping[selectedMenu]);
      SetAlertState(undefined);
      setSelectedSevices([]);
      await getAllowResouceList(sideMenuMapping[selectedMenu]);
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      // SetAlertState({
      //   statusCode: error?.status || 400,
      //   message: "Failed To Trigger Pipeline !",
      // });
    }
  }

  //   async function handleModalSubmitButtonAction() {
  //     try {
  //       let reqBody;
  //       if (selectedMenu === "Container") {
  //         reqBody = {
  //           pipelineName: "Create GCP Cluster",
  //           clusterName: userInput.clusterName,
  //           nodePoolName: userInput.nodePoolName,
  //           nodePoolSize: userInput.nodePoolSize,
  //         };
  //       } else if (selectedMenu === "Compute") {
  //         reqBody = {
  //           pipelineName: "Create GCP Vms",
  //           machineType: userInput.machineType,
  //           vmName: userInput.vmName,
  //         };
  //       } else if (selectedMenu === "Storage") {
  //         reqBody = {
  //           pipelineName: "Create GCP Storage",
  //           bucketName: userInput.bucketName,
  //           regionName: userInput.regionName,
  //         };
  //       } else if (selectedMenu === "Network") {
  //         reqBody = {
  //           pipelineName: "Create GCP Networking",
  //           vpcName: "my-custom-vpc",
  //           subnetName: userInput.subnetName,
  //           regionName: userInput.regionName,
  //         };
  //       } else if (selectedMenu === "Database") {
  //         reqBody = {
  //           pipelineName: "Create GCP Database",
  //           instanceName: userInput.instanceName,
  //           dbName: userInput.dbName,
  //           regionName: userInput.regionName,
  //         };
  //       }

  //       // console.log("userInput=======", userInput);
  //       const token = sessionStorage.getItem("accessToken");
  //       handleClose();
  //       // const res = await configureCloudProvider(token, reqBody);
  //       const res = { status: 200, message: "Saving information" };
  //       //  console.log("res=====", res);
  //       if (res.status == 200) {
  //         SetAlertState({
  //           statusCode: res.status,
  //           message: "Pipeline triggered Successfully !",
  //         });
  //       }
  //       // eslint-disable-next-line no-unused-vars
  //     } catch (error) {
  //       SetAlertState({
  //         statusCode: error?.status || 400,
  //         message: "Failed To Trigger Pipeline !",
  //       });
  //     }
  //   }

  const container = [
    {
      name: "Amazon EKS",
      image: EKS,
      cloudProviderType: "AWS",
    },
    {
      name: "AWS ECR",
      image: ECRIcon,
      cloudProviderType: "AWS",
    },
    {
      name: "GKE",
      image: GKE,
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
      image: EC2,
      cloudProviderType: "AWS",
    },
    {
      name: "Compute Engine",
      image: computeEngine,
      cloudProviderType: "GCP",
    },
    {
      name: "GCP MIG",
      image: gcpMigIcon,
      cloudProviderType: "GCP",
    },
    {
      name: "AWS ECS Fargate",
      image: ECSIcon,
      cloudProviderType: "AWS",
    },
    {
      name: "Cloud Run",
      image: cloudRun,
      cloudProviderType: "GCP",
    },
    {
      name: "Lambda",
      image: lambda,
      cloudProviderType: "AWS",
    },
    {
      name: "Cloud Function",
      image: cloudFunction,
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
      image: s3,
      cloudProviderType: "AWS",
    },
    {
      name: "cloud Storage",
      image: cloudStorage,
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
      image: awsVpc,
      cloudProviderType: "AWS",
    },
    {
      name: "CloudFront (CDN)",
      image: cloudFrontIcon,
      cloudProviderType: "AWS",
    },
    {
      name: "Google VPC",
      image: googleVpc,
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
      image: RDS,
      cloudProviderType: "AWS",
    },
    {
      name: "Google Cloud SQL",
      image: gcpSql,
      cloudProviderType: "GCP",
    },
    {
      name: "Azure SQL",
      image: azure_sql,
      cloudProviderType: "Azure",
    },
  ];

  const adminSideBarMenus = [
    {
      // icon: projectMagtIcon,
      icon: resourceIcon,
      name: "Resource Provisioning",
      subMenus: [
        { icon: compute_Icon, name: "Compute", order: 0 },
        { icon: storage_Icon, name: "Storage", order: 1 },
        { icon: database_Icon, name: "Database", order: 2 },
        { icon: networking_Icon, name: "Network", order: 3 },
        { icon: container_Icon, name: "Container", order: 4 },
      ],
    },
    // {
    //   icon: cicdIcons,
    //   name: "CI/CD Pipeline",
    //   subMenus: [
    //     { icon: googleCloudIcon, name: "GCP", order: 5 },
    //     { icon: awsIcon3, name: "AWS", order: 6 },
    //   ],
    // },
    // { icon: developerIconColor, name: "Super Admin" },
    // { icon: adminIconColor, name: "Admin" },
    { icon: logoutIconColor, name: "Logout" },
  ];

  const drawer = (
    <List>
      {adminSideBarMenus.map((sideBarMenu, menuIndex) => {
        if (sideBarMenu?.subMenus?.length) {
          return (
            <React.Fragment key={sideBarMenu.name || menuIndex}>
              <ListItem
                disablePadding
                key={sideBarMenu.name || menuIndex}
                // disablePadding
                // key={sideBarMenu.name || menuIndex}
                // onClick={() =>
                //   handleSideBarMenuSelect(sideBarMenu?.subMenus[0].name)
                // }
              >
                <Tooltip
                  title={sideBarMenu.name}
                  placement="right"
                  slotProps={{
                    popper: {
                      sx: {
                        "& .MuiTooltip-tooltip": {
                          backgroundColor: "#1ABC9C",
                          color: "#fff",
                          fontWeight: 600,
                          fontSize: "14px",
                        },
                        "& .MuiTooltip-arrow": {
                          color: "#1ABC9C",
                        },
                      },
                    },
                  }}
                  arrow
                >
                  <ListItemButton
                    onClick={
                      miniDrawerOpen
                        ? () => toggleServiceCatalog(sideBarMenu.name)
                        : (e) =>
                            handleMiniSubMenuOpen(
                              e.currentTarget,
                              sideBarMenu.subMenus
                            )
                    }
                    sx={{
                      minHeight: 48,
                      justifyContent: miniDrawerOpen ? "initial" : "center",
                      px: 2.5,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: miniDrawerOpen ? 3 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      <img src={sideBarMenu.icon} alt={sideBarMenu.name} />
                    </ListItemIcon>
                    {miniDrawerOpen && (
                      <ListItemText primary={sideBarMenu.name} />
                    )}
                  </ListItemButton>
                </Tooltip>
              </ListItem>

              {openSubMenu === sideBarMenu.name && miniDrawerOpen && (
                <List sx={{ pl: 4 }}>
                  {sideBarMenu?.subMenus.map((subMenu, subIndex) => (
                    <Tooltip
                      title={sideBarMenu.name}
                      placement="right"
                      slotProps={{
                        popper: {
                          sx: {
                            "& .MuiTooltip-tooltip": {
                              backgroundColor: "#1ABC9C",
                              color: "#fff",
                              fontWeight: 600,
                              fontSize: "14px",
                            },
                            "& .MuiTooltip-arrow": {
                              color: "#1ABC9C",
                            },
                          },
                        },
                      }}
                      arrow
                    >
                      <ListItem
                        disablePadding
                        onClick={() => handleSideBarMenuSelect(subMenu.name)}
                      >
                        <ListItemButton>
                          <ListItemIcon>
                            <img src={subMenu.icon} alt={subMenu.name} />
                          </ListItemIcon>
                          <ListItemText primary={subMenu.name} />
                        </ListItemButton>
                      </ListItem>
                    </Tooltip>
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
            <Tooltip
              title={sideBarMenu.name}
              placement="right"
              slotProps={{
                popper: {
                  sx: {
                    "& .MuiTooltip-tooltip": {
                      backgroundColor: "#1ABC9C",
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "14px",
                    },
                    "& .MuiTooltip-arrow": {
                      color: "#1ABC9C",
                    },
                  },
                },
              }}
              arrow
            >
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: miniDrawerOpen ? "initial" : "center",
                  px: 2.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: miniDrawerOpen ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  <img src={sideBarMenu.icon} alt={sideBarMenu.name} />
                </ListItemIcon>
                {miniDrawerOpen && <ListItemText primary={sideBarMenu.name} />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        );
      })}
    </List>
  );

  return (
    // <div style={{ width: "100vw", height: "92vh" }}>
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        // backgroundImage: "linear-gradient(90deg, #C9D6FF, #E2E2E2)",
        // backgroundImage: "linear-gradient(to bottom right, #1F1F2E, #283347)",
        backgroundImage: "linear-gradient(90deg,	#6d6d6d, #353535)",
      }}
    >
      <CssBaseline />
      {/* AppBar - Responsive */}
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#33363b",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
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
              src={idp_main_logo2}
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
              <HelpCenter />
            </IconButton>
            <IconButton color="inherit">
              <NotificationsIcon />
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

      <Box
        style={{}}
        component="img"
        src={intelliswiftLogo}
        alt="Intelliswift Logo"
        sx={{
          position: "absolute",
          top: "75px", // height of AppBar
          right: "20px", // distance from right edge
          width: "130px",
          height: "29px",
          zIndex: (theme) => theme.zIndex.appBar + 1,
        }}
      />

      {/* Modal */}
      {/* <ServiceModal
        inputFields={modalInputFields}
        selectedMenu={selectedMenu}
        modalState={modalState}
        handleClose={handleClose}
        handleModalOnChange={handleModalOnChange}
        handleModalSubmitButtonAction={handleModalSubmitButtonAction}
      /> */}
      {/* Tabs   */}

      {selectedMenu === "GCP" && (
        <Box
          sx={{
            width: { xs: "95%", sm: "85%", md: "60%" },
            // backgroundColor: "#ECF5F2",
            backgroundColor: "linear-gradient(90deg,	#6d6d6d, #353535)",
            mt: "100px",
            mx: "auto",
            // borderRadius: 2,
            // boxShadow: 2,
            // p: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            overflowY: "auto",
            height: "80vh",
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
              <Tab
                label="Jenkins"
                sx={{ color: "#fff" }}
                icon={<img src={jenkinsLogo} alt={"Jenkins"} width="25" />}
              />
              <Tab
                label="GitLab"
                sx={{ color: "#fff" }}
                icon={<img src={gitlabLogo} alt={"GitLab"} width="25" />}
              />
              <Tab
                label="GitHub"
                sx={{ color: "#fff" }}
                icon={<img src={githubLogo} alt={"GitHub"} width="25" />}
              />
            </Tabs>
          </Box>
          {value === 0 && <JenkinsPipelineDeployForm />}
          {value === 1 && <GitLabPipelineDeployForm />}
          {value === 2 && <GitHubPipelineDeployForm />}
        </Box>
      )}

      {selectedMenu === "AWS" && (
        <Box
          sx={{
            width: { xs: "95%", sm: "85%", md: "60%" },
            // backgroundColor: "#ECF5F2",
            // backgroundColor: "#FFF",
            backgroundColor: "linear-gradient(90deg,	#6d6d6d, #353535)",
            mt: "100px",
            mx: "auto",
            // borderRadius: 2,
            // boxShadow: 2,
            p: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            overflowY: "auto",
            height: "80vh",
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
              <Tab
                label="Jenkins"
                sx={{ color: "#fff" }}
                icon={<img src={jenkinsLogo} alt={"Jenkins"} width="25" />}
              />
              <Tab
                label="GitLab"
                sx={{ color: "#fff" }}
                icon={<img src={gitlabLogo} alt={"GitLab"} width="25" />}
              />
              <Tab
                label="GitHub"
                sx={{ color: "#fff" }}
                icon={<img src={githubLogo} alt={"GitHub"} width="25" />}
              />
            </Tabs>
          </Box>
          {value === 0 && <AwsJenkinsPipelineDeployForm />}
          {value === 1 && <AwsGitLabPipelineDeployForm />}
          {value === 2 && <AwsGitHubPipelineDeployForm />}
        </Box>
      )}
      {/* Tabs content */}
      {/* {selectedMenu !== "Cloud Providers" && (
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
      )} */}

      {/* Sidebar Drawer - Responsive */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          // flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Popover
          open={Boolean(submenuAnchorEl)}
          anchorEl={submenuAnchorEl}
          onClose={handleMiniSubMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          // transitionDuration={200}
          // sx={{
          //   "& .MuiPaper-root": {
          //     width: miniDrawerOpen ? drawerWidth : miniDrawerWidth,
          //     maxHeight: "calc(100vh - 64px)",
          //     overflowY: "auto",
          //   },
          // }}
          sx={{
            "& .MuiPaper-root": {
              backgroundColor: "#2E3A4F",
              // backgroundColor: "#fbfcf2", // Your custom background color
              color: "#fff", // Optional: text color
              boxShadow: 3, // Optional: shadow
              marginLeft: "35px",
            },
          }}
        >
          <List color="red">
            {submenuItems.map((subMenu, idx) => (
              // <Tooltip
              //   title={subMenu.name}
              //   placement="right"
              //   key={subMenu.name || idx}
              // >
              <ListItem
                button
                key={subMenu.name || idx}
                onClick={() => {
                  handleSideBarMenuSelect(subMenu.name);
                  handleMiniSubMenuClose();
                }}
              >
                <ListItemIcon>
                  <img src={subMenu.icon} alt={subMenu.name} />
                </ListItemIcon>
                <ListItemText primary={subMenu.name} />
              </ListItem>
              // </Tooltip>
            ))}
          </List>
        </Popover>
        <Drawer
          variant="permanent"
          open={miniDrawerOpen}
          sx={{
            width: miniDrawerOpen ? drawerWidth : miniDrawerWidth,
            flexShrink: 0,
            whiteSpace: "nowrap",
            boxSizing: "border-box",
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            "& .MuiDrawer-paper": {
              width: miniDrawerOpen ? drawerWidth : miniDrawerWidth,
              transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              overflowX: "hidden",
              boxSizing: "border-box",
              height: "100vh",
              // top: "7.6%",
              // backgroundColor: "#ccebe5",
              backgroundColor: "#2E3A4F",
              // position: "fixed",
              color: "#fff",
            },
          }}
          PaperProps={{
            style: {
              overflowX: "hidden",
              width: miniDrawerOpen ? drawerWidth : miniDrawerWidth,
              transition: theme.transitions.create("width", {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
            },
          }}
        >
          {/* <Toolbar variant="dense" /> */}
          <Toolbar
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: miniDrawerOpen ? "flex-end" : "center",
              px: [1],
            }}
          >
            <IconButton onClick={handleMiniDrawerToggle}>
              {miniDrawerOpen ? (
                <ChevronLeftIcon sx={{ fill: "#fff" }} />
              ) : (
                <ChevronRightIcon sx={{ fill: "#fff" }} />
              )}
            </IconButton>
          </Toolbar>
          {drawer}
        </Drawer>
        {selectedMenu === "Container" && allowServices.length > 0 && (
          <CloudServicesCard
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={container.filter((e) => {
              return allowedAdminServices.includes(e.name);
            })}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            buttonName="Next"
            alertState={alertState}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleDeveloperSubmitButtonAction}
            SetAlertState={SetAlertState}
            showCheckBox={true}
            role="developer"
          />
        )}
        {selectedMenu === "Compute" && allowServices.length > 0 && (
          <CloudServicesCard
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={compute.filter((e) =>
              allowedAdminServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Next"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleDeveloperSubmitButtonAction}
            SetAlertState={SetAlertState}
            showCheckBox={true}
            role="developer"
          />
        )}
        {selectedMenu === "Storage" && allowServices.length > 0 && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={storage.filter((e) =>
              allowedAdminServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Next"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleDeveloperSubmitButtonAction}
            SetAlertState={SetAlertState}
            showCheckBox={true}
            role="developer"
          />
        )}
        {selectedMenu === "Network" && allowServices.length > 0 && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={network.filter((e) =>
              allowedAdminServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Next"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleDeveloperSubmitButtonAction}
            SetAlertState={SetAlertState}
            showCheckBox={true}
            role="developer"
          />
        )}
        {selectedMenu === "Database" && allowServices.length > 0 && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={database.filter((e) =>
              allowedAdminServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleDeveloperSubmitButtonAction}
            SetAlertState={SetAlertState}
            showCheckBox={true}
            role="developer"
          />
        )}
        {/* {selectedMenu === "GCP" && value === 0 && <JenkinsPipelineDeployForm />}
        {selectedMenu === "GCP" && value === 1 && <GitLabPipelineDeployForm />}
        {selectedMenu === "GCP" && value === 2 && <GitHubPipelineDeployForm />} */}
        {/* {selectedMenu === "AWS" && value === 0 && (
          <AwsJenkinsPipelineDeployForm />
        )} */}
        {/* {selectedMenu === "AWS" && value === 1 && (
          <AwsGitHubPipelineDeployForm />
        )}
        {selectedMenu === "AWS" && value === 2 && (
          <AwsGitLabPipelineDeployForm />
        )} */}
      </Box>

      {/* Footer  */}
      <Footer />
    </div>
  );
};

export default DeveloperDashboard;
