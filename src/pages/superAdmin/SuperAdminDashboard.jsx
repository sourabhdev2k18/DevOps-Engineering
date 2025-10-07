import React, { useEffect, useState } from "react";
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
  Tooltip,
  Popover,
} from "@mui/material";
import HelpCenter from "@mui/icons-material/HelpCenter";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import CloudServicesCard from "../../components/CloudServicesCard";
import Footer from "../../components/Footer";
import Notification from "../../components/Notification";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import UnderDevelopment from "../../pages/underDevelopmentPage/UnderDevelopment";
import CostDashboard from "../azure-billing/CostDashboard";
import ServiceCostPieChart from "../azure-billing/ServiceCostPieChart";
import ServiceDonutChart from "../azure-billing/ServiceDonutChart";
import LocationDonutChart from "../azure-billing/LocationDonutChart";
import AzureCostTable from "../azure-billing/AzureCostTable";
// import Popover from "@mui/material/Popover";
const drawerWidth = 250;
const miniDrawerWidth = 60;
import { createServiceAllowedAccess } from "../../api/index";

import {
  cloudProviderIcon,
  serviceCatalogIcon,
  department_meng,
  cost_billing2,
  costResourceIcon,
  developerIconColor,
  logoutIcon,
  containerIcon,
  costIcon,
  computeIcon,
  storageIcon,
  networkingIcon,
  databaseIcon,
  googleCloudProvider,
  awsCloudProvider,
  azureCloudProvider,
  EKS,
  GKE,
  EC2,
  computeEngine,
  cloudRun,
  lambda,
  gcpMigIcon,
  cloudFunction,
  s3,
  cloudStorage,
  awsVpc,
  googleVpc,
  RDS,
  gcpSql,
  idpLogo,
  googleCloudIcon,
  awsIcon,
  azureIcon,
  adminIconColor,
  billingIcon,
  servicesIcon,
  cloudServiceProvider,
  logoutIconColor,
  intelliswiftLogo,
  idp_main_logo2,
  compute_Icon,
  storage_Icon,
  database_Icon,
  networking_Icon,
  container_Icon,
  azure_aks,
  gcpGarIcon,
  azure_sql,
  azure_storage,
  azure_vm,
  azure_vnet,
  cloudFrontIcon,
  ECRIcon,
  ECSIcon,
} from "../../utils/constant";
import TotalCost from "../../pages/billing/TotalCost";
import ServicesPieChart from "../../pages/billing/ServicesPieChart";
import ReportChart from "../../pages/billing/ReportChart";
import FreeTrial from "../../pages/billing/FreeTrial";
import DataUsageBar from "../../pages/billing/DataUsageBar";
import ReportTable from "../../pages/billing/ReportTable";
import AwsCostChart from "../../pages/aws-billing/AwsCostChart";
import AwsCostBarChart from "../aws-billing/AwsCostBarChart";
import AwsTotalCost from "../../pages/aws-billing/AwsTotalCost";
import CostMonitor from "../aws-billing/CostMonitor";
import style from "./superAdminDashboard.module.css";
import { awsBillingInfo } from "../../api/index";
// const drawerWidth = 240;
import { useMsal } from "@azure/msal-react";
import axios from "axios";

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSevices, setSelectedSevices] = useState([]);
  // const [isServiceCatalogOpen, setServiceCatalogOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("Cloud Providers");
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false); // State to control drawer
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const [alertState, SetAlertState] = useState(undefined);

  const [selectedCloudProvider, SetSelectedCloudProvider] = useState([]);
  const [miniDrawerOpen, setMiniDrawerOpen] = useState(true);
  const [continueButtonDisabled, setContinueButtonDisabled] = useState(true);
  const [disableCatalog, setDisableCatalog] = useState(false);
  // const [isOpenRightDrawer, setIsOpenRightDrawer] = useState(false);
  // const [costData, setCostData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [data, setData] = useState([]);
  const [submenuAnchorEl, setSubmenuAnchorEl] = useState(null);
  const [submenuItems, setSubmenuItems] = useState([]);
  const { instance, accounts } = useMsal();

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    awsBillingInfo(token).then((response) => {
      console.log("Total Cost Aws3-", response.data);
      // const formattedData = response.data.ResultsByTime.map((item) => ({
      //   date: item.TimePeriod.Start,
      //   cost: parseFloat(item.Total.BlendedCost.Amount),
      // }));
      setData(response.data);
    });

    //   awsCostDetails(token).then((response) => {
    //     console.log("Total Cost Aws4-", response.data);
    //     // const formattedData = response.data.ResultsByTime.map((item) => ({
    //     //   date: item.TimePeriod.Start,
    //     //   cost: parseFloat(item.Total.BlendedCost.Amount),
    //     // }));
    //     setCostData(response.data);
    //   });
  }, []);

  // useEffect(() => {
  //   if (alertState) {
  //     const timer = setTimeout(() => {
  //       SetAlertState(undefined);
  //     }, 5000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [alertState]);

  // const { instance, accounts } = useMsal();

  const signIn = async () => {
    const response = await instance.loginPopup({
      scopes: ["https://management.azure.com/.default"],
    });
    instance.setActiveAccount(response.account);
  };

  useEffect(() => {
    if (accounts.length === 0) {
      signIn();
    }
  }, [accounts, instance]);

  const fetchCosts = async () => {
    const response = await instance.acquireTokenSilent({
      scopes: ["https://management.azure.com/.default"],
      account: accounts[0],
    });
    const token = response.accessToken;
    const SUB_ID = "14983253-c504-4850-97a7-37cd414037b4"; // Replace with your Azure subscription ID
    axios.defaults.headers.common["ClientType"] = "MyApp-CostDashboard";
    const res = await axios.post(
      `https://management.azure.com/subscriptions/${SUB_ID}/providers/Microsoft.CostManagement/query?api-version=2019-11-01`,
      {
        // type: "Usage",
        // timeframe: "MonthToDate",
        // dataset: {
        //   granularity: "Daily",
        //   aggregation: {
        //     totalCost: {
        //       name: "PreTaxCost",
        //       function: "Sum",
        //     },
        //   },
        // },
        type: "ActualCost",
        timeframe: "MonthToDate",
        dataset: {
          granularity: "None",
          aggregation: {
            totalCost: {
              name: "PreTaxCost",
              function: "Sum",
            },
          },
          grouping: [
            { type: "Dimension", name: "ServiceName" },
            { type: "Dimension", name: "ResourceLocation" },
            { type: "Dimension", name: "SubscriptionName" },
          ],
        },
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(res.data.properties);
    setPieData(res.data.properties);
  };

  const toggleDrawer = (status) => () => {
    console.log("buton called");
    setOpen(status);
  };

  const handleChange = (event, newValue) => {
    console.log("event ====", event);
    console.log("new value ===", newValue);
    setValue(newValue);
  };

  const handleMiniSubMenuOpen = (anchorEl, subMenus) => {
    console.log("anchorEl ====", anchorEl);
    setSubmenuAnchorEl(anchorEl);
    setSubmenuItems(subMenus);
  };
  const handleMiniSubMenuClose = () => {
    setSubmenuAnchorEl(null);
    setSubmenuItems([]);
  };
  // const toggleServiceCatalog = () => {
  //   console.log("name ========2", name);
  //   setServiceCatalogOpen((prev) => !prev);
  // };

  const toggleServiceCatalog = (menuName) => {
    console.log("name ========2", menuName);
    setOpenSubMenu((prev) => (prev === menuName ? null : menuName));
  };
  const handleDrawerToggle = () => {
    console.log("name ========1", name);
    setMobileOpen(!mobileOpen);
  };
  const handleMiniDrawerToggle = () => {
    setMiniDrawerOpen((prev) => !prev);
  };
  const handleSelect = (name) => {
    console.log("name ========", name);

    setSelectedSevices((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  function handleSideBarMenuSelect(selectedMenuName) {
    if (selectedMenuName === "Logout") {
      // navigate("/super-admin-login");
      navigate("/admin-login");
    }
    if (selectedMenuName === "Developer") {
      navigate("/developer-login");
    }
    if (selectedMenuName === "Admin") {
      navigate("/admin-login");
    }
    if (selectedMenuName === "Azure Billing") {
      console.log("Azure Billing Clicked");
      fetchCosts();
    }
    console.log("Left side bar Menu Button Clicked ", selectedMenuName);
    setSelectedMenu(selectedMenuName);
    // setSelectedSevices([]);
    // SetAlertState(undefined);
    if (selectedMenu === "Cloud Providers") {
      SetSelectedCloudProvider([]);
    }

    if (
      selectedMenuName === "Cloud Providers" ||
      selectedMenuName === "Cloud Billing Dashboard" ||
      selectedMenuName === "Logout"
    ) {
      setDisableCatalog(false); // Disable Service Catalog
    }
  }

  async function handleSuperAdminContinueButtonAction(buttonName) {
    if (buttonName === "Continue") {
      SetAlertState(undefined);
      setContinueButtonDisabled(true);
      setDisableCatalog(true);
    }
  }

  async function handleSuperAdminSubmitButtonAction(buttonName) {
    console.log("selected buttonName =====", buttonName);
    console.log("selected service =====", selectedSevices);
    console.log("selectedMenu =====", selectedMenu);

    if (buttonName === "Submit" && selectedMenu === "Cloud Providers") {
      console.log("selected service =====", selectedSevices);
      setContinueButtonDisabled(false);
      if (selectedMenu === "Cloud Providers") {
        SetSelectedCloudProvider(selectedSevices);
        // setSelectedSevices([]);
      }
      SetAlertState({
        statusCode: 200,
        message: `Great! you have selected ${selectedSevices.join(", ")}`,
      });
      // setSelectedMenu("Container");
      // setSelectedMenu("Compute");
    } else {
      const token = sessionStorage.getItem("accessToken");

      console.log("seleted Menu =====", selectedMenu);
      console.log("seleted selectedSevices =====", selectedSevices);

      const reqBody = {
        serviceTypes: selectedMenu,
        services: selectedSevices,
      };

      try {
        const res = await createServiceAllowedAccess(token, reqBody);
        // SetAlertState({ statusCode: res.status, message: res.data });
        SetAlertState({
          statusCode: res.status,
          message: `Great! you have selected ${selectedSevices
            .filter((s) => !["AWS", "GCP", "Azure"].includes(s))
            .join(", ")} as service`,
        });
      } catch (error) {
        SetAlertState({
          statusCode: error?.status || 400,
          message: error?.data || "Failed To Perform Operation !",
        });
      }
    }
  }

  const cloudProviders = [
    {
      name: "GCP",
      image: googleCloudProvider,
      cloudProviderType: "GCP",
    },
    {
      name: "AWS",
      image: awsCloudProvider,
      cloudProviderType: "AWS",
    },
    {
      name: "Azure",
      image: azureCloudProvider,
      cloudProviderType: "Azure",
    },
  ];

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
      name: "AKS",
      image: azure_aks,
      cloudProviderType: "Azure",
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
      image: EC2,
      cloudProviderType: "AWS",
    },
    {
      name: "Compute Engine",
      image: computeEngine,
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
      name: "GCP MIG",
      image: gcpMigIcon,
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

  const sideBarMenus = [
    { icon: cloudServiceProvider, name: "Cloud Providers" },
    {
      icon: servicesIcon,
      name: "Service Catalog",
      subMenus: [
        { icon: compute_Icon, name: "Compute", order: 0 },
        { icon: storage_Icon, name: "Storage", order: 1 },
        { icon: database_Icon, name: "Database", order: 2 },
        { icon: networking_Icon, name: "Network", order: 3 },
        { icon: container_Icon, name: "Container", order: 4 },
      ],
    },
    // { icon: department_meng, name: "Department Mange." },
    {
      icon: cost_billing2,
      name: "Cloud Billing Dashboard",
      subMenus: [
        { icon: googleCloudIcon, name: "GCP Billing", order: 5 },
        { icon: awsIcon, name: "AWS Billing", order: 6 },
        { icon: azureIcon, name: "Azure Billing", order: 7 },
      ],
    },
    // { icon: adminIconColor, name: "Admin" },
    // { icon: developerIconColor, name: "Developer" },
    { icon: logoutIconColor, name: "Logout" },
  ];

  // const drawer = (
  //   <List>
  //     {sideBarMenus.map((sideBarMenu, menuIndex) => {
  //       if (sideBarMenu?.subMenus?.length) {
  //         return (
  //           <React.Fragment key={sideBarMenu.name || menuIndex}>
  //             <ListItem
  //               disablePadding
  //               key={sideBarMenu.name || menuIndex}
  //               // onClick={() =>
  //               //   handleSideBarMenuSelect(sideBarMenu?.subMenus[0].name)
  //               // }
  //             >
  //               <ListItemButton
  //                 onClick={() => toggleServiceCatalog(sideBarMenu.name)}
  //               >
  //                 <ListItemIcon>
  //                   <img src={sideBarMenu.icon} />
  //                 </ListItemIcon>
  //                 <ListItemText primary={sideBarMenu.name} />
  //               </ListItemButton>
  //             </ListItem>
  //             {console.log("openSubMenu ====", openSubMenu)}
  //             {openSubMenu === sideBarMenu.name && (
  //               <List sx={{ pl: 4 }}>
  //                 {sideBarMenu?.subMenus.map((subMenu, subIndex) => (
  //                   <ListItem
  //                     key={subMenu.name || subIndex}
  //                     disablePadding
  //                     onClick={() => handleSideBarMenuSelect(subMenu.name)}
  //                   >
  //                     <ListItemButton>
  //                       <ListItemIcon>
  //                         <img src={subMenu.icon} />
  //                       </ListItemIcon>
  //                       <ListItemText primary={subMenu.name} />
  //                     </ListItemButton>
  //                   </ListItem>
  //                 ))}
  //               </List>
  //             )}
  //           </React.Fragment>
  //         );
  //       }
  //       return (
  //         <ListItem
  //           disablePadding
  //           key={sideBarMenu.name || menuIndex}
  //           onClick={() => handleSideBarMenuSelect(sideBarMenu.name)}
  //         >
  //           <ListItemButton>
  //             <ListItemIcon>
  //               <img src={sideBarMenu.icon} />
  //             </ListItemIcon>
  //             <ListItemText primary={sideBarMenu.name} />
  //           </ListItemButton>
  //         </ListItem>
  //       );
  //     })}
  //   </List>
  // );

  const drawer = (
    <List>
      {/* <Popover
        open={Boolean(submenuAnchorEl)}
        anchorEl={submenuAnchorEl}
        onClose={handleMiniSubMenuClose}
        // onClick={
        //   miniDrawerOpen
        //     ? () => toggleServiceCatalog(sideBarMenu.name)
        //     : (e) => handleMiniSubMenuOpen(e, sideBarMenu.subMenus)
        // }
        anchorOrigin={{
          vertical: "center",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "left",
        }}
      >
        <List>
          {submenuItems.map((subMenu, idx) => (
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
          ))}
        </List>
      </Popover> */}
      {sideBarMenus.map((sideBarMenu, menuIndex) => {
        const isServiceCatalog = sideBarMenu.name === "Service Catalog";
        const isDisabled = isServiceCatalog && !disableCatalog;

        if (sideBarMenu?.subMenus?.length) {
          return (
            <React.Fragment key={sideBarMenu.name || menuIndex}>
              <ListItem disablePadding key={sideBarMenu.name || menuIndex}>
                <Tooltip
                  title={
                    isDisabled
                      ? "Complete Cloud Providers selection first"
                      : sideBarMenu.name
                  }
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
                  placement="right"
                  arrow
                >
                  <span style={{ width: "100%", display: "flex" }}>
                    <ListItemButton
                      onClick={
                        isDisabled
                          ? undefined
                          : miniDrawerOpen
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
                        opacity: isDisabled ? 0.5 : 1,
                        pointerEvents: isDisabled ? "none" : "auto",
                        cursor: isDisabled ? "not-allowed" : "pointer",
                      }}
                      disabled={isDisabled}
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
                  </span>
                </Tooltip>
              </ListItem>
              {/* ...submenus... */}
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
                      key={subMenu.name || subIndex}
                    >
                      <ListItem
                        key={subMenu.name || subIndex}
                        disablePadding
                        onClick={
                          isDisabled
                            ? undefined
                            : () => handleSideBarMenuSelect(subMenu.name)
                        }
                      >
                        <ListItemButton disabled={isDisabled}>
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
    // <div style={{ width: "100%" }}>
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
      <Box
        style={{}}
        component="img"
        src={intelliswiftLogo}
        alt="Intelliswift Logo"
        sx={{
          position: "absolute",
          top: "75px", // height of AppBar
          right: "20px", // distance from right edge
          width: "116px",
          height: "29px",
          zIndex: (theme) => theme.zIndex.appBar + 1,
        }}
      />
      {/* <Toolbar /> */}
      {/* Tabs   */}
      {/* <img src={intelliswiftLogo} alt={"Intelliswift Logo"} /> */}
      {selectedMenu === "Service Catalog" && disableCatalog && (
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
              <Tab label="Compute" />
              <Tab label="Storage" />
              <Tab label="Database" />
              <Tab label="Network" />
              <Tab label="Container" />
            </Tabs>
          </Box>
        </Box>
      )}
      {/* Tabs content */}
      {selectedMenu === "Service Catalog" && (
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
      {/* <Box sx={{ height: "100%", display: "flex" }}> */}
      {/* <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      > */}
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
          {/* Uncomment this to open and close drawer */}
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

        {/* Main Content */}
        {selectedMenu === "Cloud Providers" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={cloudProviders}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            continueButtonName="Continue"
            continueButtonDisabled={
              selectedSevices.length === 0 || continueButtonDisabled
            }
            buttonName="Submit"
            setSelectedMenu={setSelectedMenu}
            selectedCloudProvider={["GCP", "AWS", "Azure"]}
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            handleContinueButtonAction={handleSuperAdminContinueButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}

        {selectedMenu === "Container" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={container}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            previousButtonName="Previous"
            nextButtonName="Next"
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}

        {selectedMenu === "Compute" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={compute}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            previousButtonName="Previous"
            nextButtonName="Next"
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}

        {selectedMenu === "Storage" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={storage}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            previousButtonName="Previous"
            nextButtonName="Next"
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}

        {selectedMenu === "Network" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={network}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            previousButtonName="Previous"
            nextButtonName="Next"
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}

        {selectedMenu === "Database" && (
          <CloudServicesCard
            // bgColor="linear-gradient(90deg, #C9D6FF, #E2E2E2)"
            // bgColor="#2E3A4F"
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={database}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
            previousButtonName="Previous"
            nextButtonName="Next"
            buttonName="Submit"
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleSuperAdminSubmitButtonAction}
            alertState={alertState}
            role="superAdmin"
          />
        )}
        {selectedMenu === "Department Mange." && <UnderDevelopment />}
        {/* {selectedMenu === "Cost & Resource" && (<BigQueryDataComponent/>)} */}
        {/* {selectedMenu === "Cost & Resource" && ( */}
        {selectedMenu === "GCP Billing" && (
          <div className={style.dashboard}>
            <h2
              style={{
                textAlign: "center",
                width: "100%",
                margin: "24px 0",
                color: "#fff",
              }}
            >
              GCP Billing Dashboard
            </h2>
            {/* First row: TotalCost, DataUsageBar, ServicesPieChart */}
            <div
              style={{
                display: "flex",
                gap: "24px",
                marginBottom: "24px",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <div
                className={style.panel}
                style={{
                  backgroundColor: "#2E3A4F",
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <TotalCost />
              </div>
              <div
                className={style.panel}
                style={{
                  backgroundColor: "#2E3A4F",
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <DataUsageBar />
              </div>
              <div
                className={style.panel}
                style={{
                  backgroundColor: "#2E3A4F",
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ServicesPieChart style={{ backgroundColor: "#eee" }} />
              </div>
            </div>
            {/* Second row: ReportTable full width */}
            <div className={style.panel}>
              <ReportTable style={{ backgroundColor: "#ccc" }} />
            </div>
          </div>
        )}
        {selectedMenu === "AWS Billing" && (
          <div className={style.dashboard}>
            <h2
              style={{
                textAlign: "center",
                width: "100%",
                margin: "24px 0",
                color: "#fff",
              }}
            >
              AWS Billing Dashboard
            </h2>
            <div className={style.panel} style={{ backgroundColor: "#2E3A4F" }}>
              <AwsTotalCost style={{ backgroundColor: "#eee" }} />
            </div>
            <div className={style.panel} style={{ backgroundColor: "#2E3A4F" }}>
              <CostMonitor style={{ backgroundColor: "#ccc" }} />
            </div>
            {/* <div className={style.panel}> */}
            <div
              style={{
                width: "100%",
                // height: "100%",
                // marginLeft: "300px",
                border: "1px solid green",
                paddingTop: "20px",
                marginTop: "20px",
                backgroundColor: "#2E3A4F",
              }}
            >
              {/* <div className={style.panel}>
              <AwsCostChart style={{ backgroundColor: "#ccc" }} />
            </div> */}
              {/* <div className={style.panel}>
              <AwsCostChart2 style={{ backgroundColor: "#ccc" }} data={data} />
            </div> */}
              <AwsCostBarChart
                style={{ backgroundColor: "#ccc" }}
                data={data}
              />
            </div>
          </div>
        )}

        {selectedMenu === "Azure Billing" && (
          <div className={style.dashboard}>
            <h2
              style={{
                textAlign: "center",
                width: "100%",
                margin: "24px 0",
                color: "#fff",
              }}
            >
              Azure Billing Dashboard
            </h2>
            <div className={style.panel} style={{ backgroundColor: "#2E3A4F" }}>
              {/* <AwsTotalCost style={{ backgroundColor: "#eee" }} /> */}
              {/* {pieData && <ServiceCostPieChart data={pieData} />} */}
              {pieData && <ServiceDonutChart data={pieData} />}
            </div>
            <div className={style.panel} style={{ backgroundColor: "#2E3A4F" }}>
              <LocationDonutChart data={pieData} />
            </div>
            {/* <div className={style.panel}> */}
            {/* <div
              style={{
                width: "100%",
                // height: "100%",
                // marginLeft: "300px",
                border: "1px solid green",
                paddingTop: "20px",
                marginTop: "20px",
                backgroundColor: "#2E3A4F",
              }}
            > */}
            {/* <div className={style.panel}>
              <AwsCostChart style={{ backgroundColor: "#ccc" }} />
            </div> */}
            <div className={style.panel}>
              <AzureCostTable data={pieData} />
            </div>
            {/* {pieData && <ServiceCostPieChart data={pieData} />} */}
            {/* <CostDashboard /> */}
            {/* </div> */}
          </div>
        )}
      </Box>
      {/* Footer  */}

      <Footer />
    </div>
  );
};

export default SuperAdminDashboard;
