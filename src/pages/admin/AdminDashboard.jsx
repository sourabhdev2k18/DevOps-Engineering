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
  Button,
  Modal,
  Divider,
  TextField,
  Tooltip,
  Popover,
  SvgIcon,
  // DeleteIcon,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import HelpCenter from "@mui/icons-material/HelpCenter";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import CloudServicesCard from "../../components/CloudServicesCard";
import Footer from "../../components/Footer";
import Notification from "../../components/Notification";
import ServiceModal from "../../components/Modal";
import style from "./adminDashboard.module.css";
import UnderDevelopment from "../../pages/underDevelopmentPage/UnderDevelopment";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChatBot from "../chatbot/ChatBot";
import { saveAllowedServices, getAllowedServices } from "../../api/index";

const drawerWidth = 240;
const miniDrawerWidth = 60;

import {
  pollBuildStagesStatus,
  getBuildUrl,
  configureCloudProvider,
  configureCloudProviderForAWS,
  configureCloudProviderForAzure,
  getServiceAllowedAccess,
  getDeveloperRequestConfig,
  deleteDeveloperRequestConfig,
  deleteSuperAdminConfig,
  // getAiPredictibility,
} from "../../api/index";

import {
  logoutIcon,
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
  adminApprovalIcon,
  monitorLogIcon,
  adminTaskDashIcon,
  costIcon,
  googleCloudIcon,
  awsIcon,
  azureIcon,
  adminIconColor,
  billingIcon,
  servicesIcon,
  cloudServiceProvider,
  logoutIconColor,
  intelliswiftLogo,
  developerIconColor,
  idp_main_logo2,
  approval_queue,
  monitoring_dashboard,
  admin_task,
  azureCloudProvider,
  azure_aks,
  gcpGarIcon,
  azure_sql,
  azure_storage,
  azure_vm,
  azure_vnet,
  compute_Icon,
  storage_Icon,
  database_Icon,
  networking_Icon,
  container_Icon,
  ECSIcon,
  ECRIcon,
  cloudFrontIcon,
} from "../../utils/constant";

import GrafanaDashboard from "../grafana/gcp/GrafanaDashboard";
import AWSGrafanaDashboard from "../grafana/aws/AWSGrafanaDashboard";
import AzureGrafanaDashboard from "../grafana/azure/AzureGrafanaDashboard";

const dashboardUrl =
  'http://172.20.3.42:3001/d-solo/k3_rook_global/k3s-with-rook-global-overview?orgId=1&from=1747971062147&to=1747974662147&timezone=browser&var-k8s_version=v1.32.3-gke.1200&var-DS_PROMETHEUS=cekn1oyywvqioc&refresh=30s&panelId=63&__feature.dashboardSceneSolo" width="450" height="200" frameborder="0"';

// TODO - table data

import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#FFFFFF",
    color: "#7C47A0",
    fontWeight: "bold",
    fontSize: "1rem",
    letterSpacing: "0.5px",
    borderTopLeftRadius: "16px", // only for first cell
    borderTopRightRadius: "16px",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 15,
    color: "#222",
    // border: "0.5px solid rgb(173, 179, 189)",
    // borderRadius: "2px",
  },

  [`&.${tableCellClasses.head}:first-of-type`]: {
    borderTopLeftRadius: "12px",
  },
  [`&.${tableCellClasses.head}:last-of-type`]: {
    borderTopRightRadius: "12px",
  },
  [`&.${tableCellClasses.body}:first-of-type`]: {
    borderBottomLeftRadius: "12px",
  },
  [`&.${tableCellClasses.body}:last-of-type`]: {
    borderBottomRightRadius: "12px",
  },
  fontSize: 15,
  background: "#fff",
  border: "none",
}));

const StyledTableRow = styled(TableRow)(() => ({
  transition: "background 0.2s",
  "&:hover": {
    backgroundColor: "#f0f4ff", // subtle blue highlight
    boxShadow: "0 2px 8px rgba(46,58,79,0.08)",
  },
  // Odd rows
  "&:nth-of-type(odd)": {
    backgroundColor: "#F2F5FA", // light gray-blue
  },
  // Even rows
  "&:nth-of-type(even)": {
    backgroundColor: "#FFFFFF", // white or any other color
  },
  // Remove border from last row
  "&:last-child td, &:last-child th": {
    // border: 0,
  },
  "&:hover td": {
    boxShadow: "0 2px 8px rgba(46,58,79,0.04)",
    zIndex: 1,
    position: "relative",
  },
}));

const serviceBasedProvider = {
  "Amazon EKS": "AWS",
  "AWS ECR": "AWS",
  "AWS ECS Fargate": "AWS",
  GKE: "GCP",
  EC2: "AWS",
  "Compute Engine": "GCP",
  "Cloud Run": "GCP",
  Lambda: "AWS",
  "Cloud Function": "GCP",
  "GCP GAR": "GCP",
  "GCP MIG": "GCP",
  S3: "AWS",
  "cloud Storage": "GCP",
  "Amazon VPC": "AWS",
  "CloudFront (CDN)": "AWS",
  "Google VPC": "GCP",
  RDS: "AWS",
  "Google Cloud SQL": "GCP",
  "Virtual Machine": "Azure",
  "Blob Storage": "Azure",
  "Azure SQL": "Azure",
  VNET: "Azure",
  AKS: "Azure",
};

const rows = [];

const AdminDashboard = () => {
  console.log("Admin Dashboard Page Render !");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSevices, setSelectedSevices] = useState([]);
  // const [isServiceCatalogOpen, setServiceCatalogOpen] = useState(false);
  const [submenuAnchorEl, setSubmenuAnchorEl] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [miniDrawerOpen, setMiniDrawerOpen] = useState(true);
  const [submenuItems, setSubmenuItems] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState("Container");
  // const [isPipelineTrigger, setIsPipelineTrigger] = useState(undefined);
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false); // State to control drawer

  const [tableRows, setTableRows] = useState(rows);

  const [alertState, SetAlertState] = useState(undefined);

  // TODO - This wil come from DB
  const [selectedCloudProvider, SetSelectedCloudProvider] = useState([]);

  const [allowServices, SetAllowServices] = useState([]);

  const [pipelineData, setPipelineData] = useState({});

  const [modalState, SetModalState] = useState(false);

  const [modalInputFields, SetModalInputFields] = useState([]);
  // const [allowedServices, setAllowedServices] = useState({});

  const handleOpen = () => SetModalState(true);
  const handleClose = () => SetModalState(false);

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

  const [runningServices, setRunningServices] = useState({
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

  useEffect(() => {
    console.log("tableRows has changed:", tableRows);
    // Perform other actions here if necessary
  }, [tableRows]);

  async function fetchAllowedServices(selectedSevices) {
    const token = sessionStorage.getItem("accessToken");
    console.log("selectedSevices ====", selectedSevices);
    const res = await saveAllowedServices(token, selectedSevices);
    console.log("fetchAllowedServices res ====1", res);
    if (res.status == 200) {
      // setIsPipelineTrigger(true);
      SetAlertState({
        statusCode: res.status,
        message: "Service is allowed successfully !",
      });
    }
    // setAllowedServices(res.data); // Show only these in the catalog
  }

  const buildStageIntervalRefs = {
    Container: useRef(null),
    Compute: useRef(null),
    Storage: useRef(null),
    Network: useRef(null),
    Database: useRef(null),
  };

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: "#2E3A4F",
      color: "#fff",
      fontWeight: "bold",
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
      border: "0.5px solid rgb(173, 179, 189)",
      borderRadius: "2px",
    },
  }));

  const startPollingBuildStageStatus = (key) => {
    if (!buildStages[key]) return; // Skip if queue URL is empty

    console.log(
      `startPollingBuildStageStatus started for ${key}:`,
      buildStages[key]
    );

    setRunningServices((prev) => ({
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
            if (pipelineStatus === "COMPLETED") {
              const res1 = await deleteDeveloperRequestConfig(token, {
                serviceName: serviceNameState,
                iddeveloperRequests: 8,
              });
              const superRes = await deleteSuperAdminConfig(token, {
                serviceName: serviceNameState,
              });
              if (superRes.status === 200) {
                try {
                  // const result = await getAiPredictibility(token);
                  // console.log("Python API result - ", result);
                  const res = await getDeveloperRequestConfig(token, {
                    selectedMenu: "Approval Queue",
                  });
                  const adminServices = await getAllowedServices(token);
                  console.log(
                    "fetchAllowedServices res ====2",
                    adminServices.data.services
                  );

                  if (res && res.data.length) {
                    // TODO - trasform the data .
                    //serviceId, serviceName, serviceConfig, approverName, status

                    const transformedTableRows = res?.data.map((row) => {
                      return {
                        // serviceId: row.iddeveloperRequests,
                        serviceId: row._id,
                        serviceName: row.serviceName,
                        serviceConfig: row.serviceConfig,
                        approverName: "Admin",
                        status: "Pending",
                      };
                    });

                    // const transformedTableRows = res?.data
                    //   .filter((row) =>
                    //     adminServices.data.services.includes(row.serviceName)
                    //   )
                    //   .map((row) => {
                    //     return {
                    //       serviceId: row.iddeveloperRequests,
                    //       serviceName: row.serviceName,
                    //       serviceConfig: row.serviceConfig,
                    //       approverName: "Admin",
                    //       status: "Pending",
                    //     };
                    //   });
                    console.log(
                      "transformedTableRows=====",
                      transformedTableRows
                    );
                    setTableRows(transformedTableRows);
                  }
                } catch (err) {
                  console.log("handleSideBarMenuSelect========", err);
                }
              }

              console.log("res1", res1);
              console.log("serviceNameState", serviceNameState);
              console.log("superRes", superRes);
              //Todo
            }
            clearInterval(buildStageIntervalRefs[key].current); // Stop polling if failed or completed

            setRunningServices((prev) => ({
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

  const [userInput, SetUserInput] = useState({});

  const handleModalOnChange = (inputField, value) => {
    SetUserInput((prev) => ({
      ...prev,
      [inputField]: value,
    }));
  };

  // const toggleServiceCatalog = () => {
  //   setServiceCatalogOpen((prev) => !prev);
  // };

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

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSelect = async (name) => {
    setSelectedSevices((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const capitalizeLabel = (label) =>
    label.charAt(0).toUpperCase() + label.slice(1);

  const ListView = ({ serviceConfig }) => {
    if (!serviceConfig || typeof serviceConfig !== "object") return null;

    return (
      <Paper>
        <List dense disablePadding>
          {Object.entries(serviceConfig).map(([key, value]) => (
            <ListItem
              key={key}
              sx={{
                py: 0.5,
                px: 1,
                borderBottom: "1px solid #eee",
                "&:last-child": { borderBottom: "none" },
              }}
            >
              <ListItemText
                primary={
                  <Box component="span">
                    <Typography
                      component="span"
                      fontWeight="medium"
                      color="text.secondary"
                    >
                      {capitalizeLabel(key)}:
                    </Typography>{" "}
                    <Typography component="span" color="text.primary">
                      {value}
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    );
  };

  const [statusButton, setStatusButton] = useState(false);

  const [serviceNameState, setServiceName] = useState("");

  const [adminApprovedService, setAdminApprovedService] = useState([]);

  useEffect(() => {
    handleAdminActionAfterApproval("Submit", serviceNameState);
  }, [adminApprovedService]);

  const handleDeleteButtonAction = async (serviceName, serviceId) => {
    const token = sessionStorage.getItem("accessToken");
    const res = await deleteDeveloperRequestConfig(token, {
      serviceName: serviceName,
      iddeveloperRequests: serviceId,
    });

    const superRes = await deleteSuperAdminConfig(token, {
      serviceName: serviceName,
    });
    console.log("res", serviceName, serviceId);
    console.log("res", superRes);
    if (res.status === 200) {
      handleSideBarMenuSelect(selectedMenu);
    }
  };

  const handleStatusButtonAction = async (serviceId, serviceName, row) => {
    // console.log("in handleStatusButtonAction");
    // const token = sessionStorage.getItem("accessToken");
    // const res = await deleteSuperAdminConfig(token, {
    //   serviceName: serviceName,
    // });
    // console.log("res", res);
    // TODO - 2
    // Toggle button state for specific serviceId
    console.log("serviceId ====", serviceId);
    setStatusButton((prevState) => ({
      ...prevState,
      [serviceId]: !prevState[serviceId],
    }));

    // TODO - approved Configuration state .
    setServiceName(serviceName);
    setAdminApprovedService((prevItems) => [...prevItems, row]);

    // handleAdminActionAfterApproval("Submit", serviceName);

    console.log("selected rows --------", row);

    // You can also perform any backend/API logic here
    console.log(`Action triggered for ${serviceId} - ${serviceName}`);
  };

  async function handleSideBarMenuSelect(selectedMenuName) {
    if (selectedMenuName === "Logout") {
      navigate("/admin-login");
    }

    if (selectedMenuName === "Developer") {
      navigate("/developer-login");
    }

    if (selectedMenuName === "Super Admin") {
      navigate("/super-admin-login");
    }

    // console.log("adminApprovedService=====", adminApprovedService);

    // console.log("sleected allowServices=====", allowServices);

    // const name = allowServices[0];
    //const serviceThatSelected= adminApprovedService.filter

    // setSelectedSevices((prev) => [...prev, name]);

    const token = sessionStorage.getItem("accessToken");

    if (selectedMenuName === "Approval Queue") {
      // TODO - call api developer configuration

      try {
        // const result = await getAiPredictibility(token);
        // console.log("Python API result - ", result);
        const res = await getDeveloperRequestConfig(token, {
          selectedMenu: selectedMenuName,
        });
        const adminServices = await getAllowedServices(token);
        console.log(
          "fetchAllowedServices res ====2",
          adminServices.data.services
        );

        if (res && res.data.length) {
          // TODO - trasform the data .
          //serviceId, serviceName, serviceConfig, approverName, status
          console.log("res?.data=====", res?.data);
          console.log(
            "res?.data=====",
            res?.data.map((row) => row._id)
          );
          const transformedTableRows = res?.data.map((row) => {
            return {
              // serviceId: row.iddeveloperRequests,
              serviceId: row._id,
              serviceName: row.serviceName,
              serviceConfig: row.serviceConfig,
              approverName: "Admin",
              status: "Pending",
            };
          });

          // const transformedTableRows = res?.data
          //   .filter((row) =>
          //     adminServices.data.services.includes(row.serviceName)
          //   )
          //   .map((row) => {
          //     return {
          //       serviceId: row.iddeveloperRequests,
          //       serviceName: row.serviceName,
          //       serviceConfig: row.serviceConfig,
          //       approverName: "Admin",
          //       status: "Pending",
          //     };
          //   });
          console.log("transformedTableRows=====", transformedTableRows);
          setTableRows(transformedTableRows);
        }
      } catch (err) {
        console.log("handleSideBarMenuSelect========", err);
      }
    }

    console.log("handleSideBarMenuSelect=====", selectedMenu);

    try {
      const res = await getServiceAllowedAccess(token, {
        selectedMenu: selectedMenuName,
      });

      if (res && res.data.length) {
        console.log(
          "res?.data[0]?.selectedServices=====",
          res?.data[0]?.selectedServices
        );
        SetAllowServices(res?.data[0]?.selectedServices);
      }
    } catch (err) {
      console.log("handleSideBarMenuSelect========", err);
    }

    console.log("Left side bar Menu Button Clicked ", selectedMenuName);
    setSelectedMenu(selectedMenuName);
    SetAlertState(undefined);
    setSelectedSevices([]);
  }

  async function handleAdminActionAfterApproval(buttonName, service) {
    if (buttonName === "Next") {
      setSelectedMenu("Container");
    } else if (buttonName === "Submit") {
      console.log("pipeline trigger for infrastructure provisioning ");

      try {
        console.log("adminApprovedService ==========", adminApprovedService);
        console.log("selected serviec ==============", selectedSevices);

        let reqBody;
        // if (selectedSevices.length) {
        const serviceName = service;
        const data = adminApprovedService.find(
          (e) => e.serviceName === serviceName
        );

        if (data) {
          const categoty = serviceCetegory[data.serviceName];
          reqBody = data.serviceConfig;
          console.log("reqBody=========", reqBody);
          const token = sessionStorage.getItem("accessToken");
          let res = "";
          console.log("data.serviceName=====", data.serviceName);
          if (serviceBasedProvider[data.serviceName] === "AWS") {
            res = await configureCloudProviderForAWS(token, reqBody);
          } else if (serviceBasedProvider[data.serviceName] === "Azure") {
            res = await configureCloudProviderForAzure(token, reqBody);
          } else {
            res = await configureCloudProvider(token, reqBody);
          }
          // const res = await configureCloudProvider(token, reqBody);
          console.log("res=====", res);
          if (res.status == 200) {
            // setIsPipelineTrigger(true);
            SetAlertState({
              statusCode: res.status,
              message: "Pipeline triggered Successfully !",
            });
            setQueueUrl((prev) => ({
              ...prev,
              // [selectedMenu]: res.data.queueUrl,
              [categoty]: res.data.queueUrl,
            }));
          }
        } else {
          SetAlertState({
            statusCode: 400,
            message: "Please Approve Service Configuration Request !",
          });
        }
        // }

        // eslint-disable-next-line no-unused-vars
      } catch (error) {
        SetAlertState({
          statusCode: error?.status || 400,
          message: "Failed To Trigger Pipeline !",
        });
      }
    }
  }

  async function handleAdminSubmitButtonAction(buttonName) {
    if (buttonName === "Next") {
      setSelectedMenu("Container");
    } else if (buttonName === "Allow") {
      fetchAllowedServices(selectedSevices);
    } else if (buttonName === "Submit") {
      console.log("pipeline trigger for infrastructure provisioning ");

      try {
        console.log("adminApprovedService ==========", adminApprovedService);
        console.log("selected serviec ==============", selectedSevices);

        let reqBody;
        if (selectedSevices.length) {
          const serviceName = selectedSevices[0];
          const data = adminApprovedService.find(
            (e) => e.serviceName === serviceName
          );

          if (data) {
            reqBody = data.serviceConfig;
            console.log("reqBody=========", reqBody);
            const token = sessionStorage.getItem("accessToken");
            // const res = await configureCloudProviderForAWS(token, reqBody);
            let res = "";
            if (serviceBasedProvider[data.serviceName] === "AWS") {
              res = await configureCloudProviderForAWS(token, reqBody);
            } else if (serviceBasedProvider[data.serviceName] === "Azure") {
              res = await configureCloudProviderForAzure(token, reqBody);
            } else {
              res = await configureCloudProvider(token, reqBody);
            }
            // const res = await configureCloudProvider(token, reqBody);
            console.log("res=====", res);
            if (res.status == 200) {
              // setIsPipelineTrigger(true);
              SetAlertState({
                statusCode: res.status,
                message: "Pipeline triggered Successfully !",
              });
              setQueueUrl((prev) => ({
                ...prev,
                [selectedMenu]: res.data.queueUrl,
              }));
            }
          } else {
            SetAlertState({
              statusCode: 400,
              message: "Please Approve Service Configuration Request !",
            });
          }
        }

        // eslint-disable-next-line no-unused-vars
      } catch (error) {
        SetAlertState({
          statusCode: error?.status || 400,
          message: "Failed To Trigger Pipeline !",
        });
      }
    }
  }

  async function handleModalSubmitButtonAction() {
    try {
      let gcpReqBody;
      if (selectedMenu === "Container") {
        if (serviceNameState === "GCP GAR") {
          gcpReqBody.serviceConfig = {
            pipelineName: "Create GCP GAR",
            region: userInput.REGION,
            repositoryName: userInput.REPOSITORY_NAME,
          };
        } else {
          gcpReqBody = {
            pipelineName: "Create GCP Cluster",
            clusterName: userInput.clusterName,
            nodePoolName: userInput.nodePoolName,
            nodePoolSize: userInput.nodePoolSize,
          };
        }
      } else if (selectedMenu === "Compute") {
        if (serviceNameState === "Cloud Function") {
          gcpReqBody.serviceConfig = {
            pipelineName: "Create GCP Cloud Function",
            region: userInput.REGION,
            functionName: userInput.FUNCTION_NAME,
          };
        } else if (serviceNameState === "Cloud Run") {
          gcpReqBody.serviceConfig = {
            pipelineName: "Create GCP Cloud Run",
            region: userInput.REGION,
            serviceName: userInput.SERVICE_NAME,
            containerImage: userInput.CONTAINER_IMAGE,
            containerPort: userInput.CONTAINER_PORT,
          };
        } else if (serviceNameState === "GCP MIG") {
          gcpReqBody.serviceConfig = {
            pipelineName: "Create GCP MIG",
            region: userInput.REGION,
            migName: userInput.MIG_NAME,
            machineType: userInput.MACHINE_TYPE,
          };
        } else {
          gcpReqBody = {
            pipelineName: "Create GCP Vms",
            machineType: userInput.machineType,
            vmName: userInput.vmName,
          };
        }
      } else if (selectedMenu === "Storage") {
        gcpReqBody = {
          pipelineName: "Create GCP Storage",
          bucketName: userInput.bucketName,
          regionName: userInput.regionName,
        };
      } else if (selectedMenu === "Network") {
        gcpReqBody = {
          pipelineName: "Create GCP Networking",
          vpcName: userInput.vpcName,
          subnetName: userInput.subnetName,
          regionName: userInput.regionName,
        };
      } else if (selectedMenu === "Database") {
        gcpReqBody = {
          pipelineName: "Create GCP Database",
          instanceName: userInput.instanceName,
          dbName: userInput.dbName,
          regionName: userInput.regionName,
        };
      }

      // aws services
      let awsreqBody = "";
      if (selectedMenu === "Container") {
        if (serviceNameState === "AWS ECR") {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS ECR",
            regionName: userInput.REGION,
            EcrRepoName: userInput.ECR_REPO_NAME,
          };
        } else {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS EKS_Cluster",
            regionName: userInput.REGION,
            clusterName: userInput.CLUSTER_NAME,
            nodeGroupName: userInput.NODE_GROUP_NAME,
            desiredSize: userInput.DESIRED_SIZE,
            maxSize: userInput.MAX_SIZE,
            minSize: userInput.MIN_SIZE,
            instanceType: userInput.INSTANCE_TYPE,
          };
        }
      } else if (selectedMenu === "Compute") {
        if (serviceNameState === "AWS ECS Fargate") {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS ECS Fargate",
            regionName: userInput.REGION,
            VpcCidr: userInput.VPC_CIDR,
            SubnetAcidr: userInput.SUBNET_A_CIDR,
            SubnetBcIdr: userInput.SUBNET_B_CIDR,
            EcsClusterName: userInput.ECS_CLUSTER_NAME,
            EcsServiceName: userInput.ECS_SERVICE_NAME,
          };
        } else if (serviceNameState === "Lambda") {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS lambda Function",
            regionName: userInput.REGION,
            LambdaFunctionName: userInput.LAMBDA_FUNCTION_NAME,
          };
        } else {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS_Instance",
            regionName: userInput.REGION,
            instanceType: userInput.INSTANCE_TYPE,
            instanceName: userInput.INSTANCE_NAME,
          };
        }
      } else if (selectedMenu === "Storage") {
        awsreqBody.serviceConfig = {
          pipelineName: "Create AWS Storage",
          regionName: userInput.REGION,
          bucketName: userInput.S3_BUCKET_NAME,
        };
      } else if (selectedMenu === "Network") {
        if (serviceNameState === "CloudFront (CDN)") {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS Cloudfront",
            regionName: userInput.REGION,
            bucketName: userInput.S3_BUCKET_NAME,
            cloudfrontComment: userInput.CLOUDFRONT_COMMENT,
          };
        } else {
          awsreqBody.serviceConfig = {
            pipelineName: "Create AWS Networking",
            regionName: userInput.REGION,
            vpcName: userInput.VPC_NAME,
            subnetName: userInput.SUBNET_NAME,
          };
        }
      } else if (selectedMenu === "Database") {
        awsreqBody.serviceConfig = {
          pipelineName: "Create AWS RDS_SQL",
          instanceName: userInput.INSTANCE_NAME,
          dbUser: userInput.DB_USER,
          dbPassword: userInput.DB_PASSWORD,
          dbName: userInput.DB_NAME,
          regionName: userInput.REGION,
        };
      }

      console.log("userInput=======", userInput);
      const token = sessionStorage.getItem("accessToken");
      handleClose();
      let res = "";
      if (serviceBasedProvider[selectedSevices[0]] === "AWS") {
        res = await configureCloudProviderForAWS(token, awsreqBody);
      } else if (serviceBasedProvider[selectedSevices[0]] === "Azure") {
        res = await configureCloudProviderForAzure(token, awsreqBody);
      } else {
        res = await configureCloudProvider(token, gcpReqBody);
      }
      // const res = await configureCloudProviderForAWS(token, reqBody);
      // const res = await configureCloudProvider(token, reqBody);
      console.log("res=====", res);
      if (res.status == 200) {
        SetAlertState({
          statusCode: res.status,
          message: "Pipeline triggered Successfully !",
        });
        setQueueUrl((prev) => ({
          ...prev,
          [selectedMenu]: res.data.queueUrl,
        }));
      }
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      SetAlertState({
        statusCode: error?.status || 400,
        message: "Failed To Trigger Pipeline !",
      });
    }
  }

  const serviceCetegory = {
    "Amazon EKS": "Container",
    "AWS ECR": "Container",
    "AWS ECS Fargate": "Compute",
    GKE: "Container",
    EC2: "Compute",
    "Compute Engine": "Compute",
    "Cloud Run": "Compute",
    "GCP GAR": "Container",
    "GCP MIG": "Compute",
    Lambda: "Compute",
    "Cloud Function": "Compute",
    S3: "Storage",
    "cloud Storage": "Storage",
    "CloudFront (CDN)": "Network",
    "Amazon VPC": "Network",
    "Google VPC": "Network",
    RDS: "Database",
    "Google Cloud SQL": "Database",
    "Virtual Machine": "Compute",
    "Blob Storage": "Storage",
    "Azure SQL": "Database",
    VNET: "Network",
    AKS: "Container",
  };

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

  const adminSideBarMenus = [
    // {
    //   // icon: projectMagtIcon,
    //   icon: adminTaskDashIcon,
    //   name: "Project Management",
    //   subMenus: [
    //     { icon: containerIcon, name: "Container", order: 0 },
    //     { icon: computeIcon, name: "Compute", order: 1 },
    //     { icon: storageIcon, name: "Storage", order: 2 },
    //     { icon: networkingIcon, name: "Network", order: 3 },
    //     { icon: databaseIcon, name: "Database", order: 4 },
    //   ],
    // },

    { icon: approval_queue, name: "Approval Queue" },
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
    {
      icon: monitoring_dashboard,
      name: "Monitoring Dashboard",
      subMenus: [
        { icon: googleCloudIcon, name: "GCP Monitoring", order: 0 },
        { icon: awsIcon, name: "AWS Monitoring", order: 1 },
        { icon: azureIcon, name: "Azure Monitoring", order: 2 },
      ],
    },
    // { icon: admin_task, name: "Admin Task Dashboard" },
    // { icon: developerIconColor, name: "Super Admin" },
    // { icon: adminIconColor, name: "Developer" },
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
                // onClick={() =>
                //   handleSideBarMenuSelect(sideBarMenu?.subMenus[0].name)
                // }
              >
                {/* <ListItemButton onClick={toggleServiceCatalog}>
                  <ListItemIcon>
                    <img src={sideBarMenu.icon} />
                  </ListItemIcon>
                  <ListItemText primary={sideBarMenu.name} />
                </ListItemButton> */}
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
            {/* <ListItemButton>
              <ListItemIcon>
                <img src={sideBarMenu.icon} />
              </ListItemIcon>
              <ListItemText primary={sideBarMenu.name} />
            </ListItemButton> */}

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
        // height: "92vh",
        display: "flex",
        flexDirection: "column",
        // backgroundImage: "linear-gradient(90deg, #C9D6FF, #E2E2E2)",
        backgroundImage: "linear-gradient(90deg,	#6d6d6d, #353535)",
        // backgroundImage: "linear-gradient(to bottom right, #1F1F2E, #283347)",
      }}
    >
      <CssBaseline />
      {/* AppBar - Responsive */}
      <AppBar
        // position="relative"
        position="fixed"
        sx={{
          // backgroundColor: "#4368C1",
          // padding: "4px 16px",
          // backgroundImage: "linear-gradient(90deg, #FFCB35, #E94335, #4385F5)",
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
          top: "75px",
          right: "20px",
          width: "130px",
          height: "29px",
          zIndex: (theme) => theme.zIndex.appBar + 1,
        }}
      />

      {/* Modal */}
      <ServiceModal
        inputFields={modalInputFields}
        selectedMenu={selectedMenu}
        modalState={modalState}
        handleClose={handleClose}
        handleModalOnChange={handleModalOnChange}
        handleModalSubmitButtonAction={handleModalSubmitButtonAction}
      />
      {/* Tabs   */}
      {selectedMenu !== "Cloud Providers" ||
        (selectedMenu !== "Approval Queue" && (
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
        ))}
      {/* Tabs content */}
      {selectedMenu !== "Cloud Providers" ||
        (selectedMenu !== "Approval Queue" && (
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
        ))}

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
              // border: "1px solid green",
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
          {/* <Toolbar /> */}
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

        {/* Notification Drawer */}
        <Notification
          toggleDrawer={toggleDrawer}
          pipelineData={pipelineData}
          open={open}
        />
        {selectedMenu === "Container" && allowServices.length > 0 && (
          <CloudServicesCard
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={container.filter((e) => {
              // console.log("e================allowedddddd=", e);
              // console.log("conatiner =======allowServices=====", allowServices);
              return allowServices.includes(e.name);
            })}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            buttonName="Allow"
            alertState={alertState}
            setQueueUrl={setQueueUrl}
            runningServices={runningServices}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleAdminSubmitButtonAction}
            role="admin"
          />
        )}
        {selectedMenu === "Compute" && allowServices.length > 0 && (
          <CloudServicesCard
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={compute.filter((e) =>
              allowServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Allow"
            setQueueUrl={setQueueUrl}
            runningServices={runningServices}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleAdminSubmitButtonAction}
            role="admin"
          />
        )}
        {selectedMenu === "Storage" && allowServices.length > 0 && (
          <CloudServicesCard
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={storage.filter((e) =>
              allowServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Allow"
            setQueueUrl={setQueueUrl}
            runningServices={runningServices}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleAdminSubmitButtonAction}
            role="admin"
          />
        )}
        {selectedMenu === "Network" && allowServices.length > 0 && (
          <CloudServicesCard
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={network.filter((e) =>
              allowServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Allow"
            setQueueUrl={setQueueUrl}
            runningServices={runningServices}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleAdminSubmitButtonAction}
            role="admin"
          />
        )}
        {selectedMenu === "Database" && allowServices.length > 0 && (
          <CloudServicesCard
            bgColor="linear-gradient(90deg,	#6d6d6d, #353535)"
            isMobile={isMobile}
            drawerWidth={drawerWidth}
            cloudServices={database.filter((e) =>
              allowServices.includes(e.name)
            )}
            selectedSevices={selectedSevices}
            handleSelect={handleSelect}
            selectedMenu={selectedMenu}
            alertState={alertState}
            buttonName="Allow"
            setQueueUrl={setQueueUrl}
            runningServices={runningServices}
            selectedCloudProvider={
              selectedCloudProvider.length
                ? selectedCloudProvider
                : ["GCP", "AWS", "Azure"]
            }
            handleSubmitButtonAction={handleAdminSubmitButtonAction}
            role="admin"
          />
        )}
        {selectedMenu === "Approval Queue" && (
          // <div className={style.dashboard}>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mt: "105px", // adjust for AppBar height
              // mb: "50px", // adjust for Footer height
              height: "calc(100vh - 160px)", // AppBar + Footer height
            }}
          >
            <TableContainer
              component={Paper}
              sx={{
                width: "90%",
                maxHeight: "100%",
                overflowY: "auto",
                // border: "2px solid #2E3A4F", // Add border here
                // borderRadius: "8px",
                border: "none",
                borderRadius: "16px",
                boxShadow: 3,
              }}
              variant="outlined"
            >
              <Table
                stickyHeader
                sx={{
                  minWidth: 700,
                  "& td, & th": {
                    padding: "14px 20px",
                    verticalAlign: "middle",
                  },
                  "& .MuiTableRow-root:not(:last-child)": {
                    borderBottom: "1px solid #e0e0e0",
                  },
                }}
                aria-label="customized table"
              >
                <TableHead>
                  <TableRow>
                    {/* <StyledTableCell
                      sx={{
                        width: 40,
                        minWidth: 40,
                        maxWidth: 40,
                      }}
                    >
                      Id
                    </StyledTableCell> */}
                    <StyledTableCell align="left">Service Name</StyledTableCell>
                    <StyledTableCell align="left">
                      Service Configuration
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      Developer Name
                    </StyledTableCell>
                    <StyledTableCell align="left">Status</StyledTableCell>
                    <StyledTableCell align="left">
                      Delete Request
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableRows.map((row) => (
                    <StyledTableRow
                      sx={{
                        width: 40,
                        minWidth: 40,
                        maxWidth: 40,
                      }}
                      key={row.serviceId}
                    >
                      {/* <StyledTableCell
                        component="th"
                        scope="row"
                        sx={{ backgroundColor: "#3f9685" }}
                      >
                        {row.serviceId}
                      </StyledTableCell> */}
                      <StyledTableCell align="left">
                        {row.serviceName}
                      </StyledTableCell>
                      <StyledTableCell
                        align="left"
                        sx={{
                          backgroundColor: "#f5f7fa",
                          fontWeight: 600,
                          color: "#2E3A4F",
                        }}
                      >
                        {/* {row.serviceConfig} */}
                        <ListView serviceConfig={row.serviceConfig} />
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {/* {row.approverName} */}
                        Harshal
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        <Tooltip title="Approve">
                          <Button
                            name={
                              statusButton[row.serviceId]
                                ? "Approved"
                                : row.status
                            }
                            style={{
                              pointerEvents: statusButton[row.serviceId]
                                ? "none"
                                : "auto",
                              // backgroundColor: statusButton[row.serviceId]
                              //   ? "#C8EFC8"
                              //   : "#1ABC9C",
                            }}
                            variant="contained"
                            // color="primary"

                            sx={{
                              "&.Mui-disabled": {
                                backgroundColor: "#8f8d8d",
                                color: "#fff",
                              },
                              // backgroundColor: "#3f9685",
                              backgroundColor: statusButton[row.serviceId]
                                ? "#8f8d8d"
                                : "#3f9685",
                              color: "#fff",
                              "&:hover": {
                                backgroundColor: "#1ABC9C",
                              },
                            }}
                            // variant="contained"
                            onClick={() => {
                              handleStatusButtonAction(
                                row.serviceId,
                                row.serviceName,
                                row
                              );
                            }}
                            // variant="outlined"
                            color="black"
                            className={style.myButton}
                            // sx={{
                            //   backgroundColor: statusButton[row.serviceId]
                            //     ? "#C8EFC8"
                            //     : "#FFB0B0",

                            //   color: statusButton[row.serviceId]
                            //     ? "#5D9C47"
                            //     : "#A75555",
                            // }}
                          >
                            {statusButton[row.serviceId]
                              ? "Triggered"
                              : row.status}
                          </Button>
                        </Tooltip>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <Tooltip title="Delete">
                          <Button
                            name={
                              statusButton[row.serviceId]
                                ? "Approved"
                                : row.status
                            }
                            // variant="contained"
                            variant="outlined"
                            onClick={() =>
                              handleDeleteButtonAction(
                                row.serviceName,
                                row.serviceId
                              )
                            }
                            color="black"
                            sx={{
                              backgroundColor: statusButton[row.serviceId]
                                ? "#3f9685"
                                : "#3f9685",

                              color: "#fff",
                              "&:hover": {
                                backgroundColor: "#1ABC9C",
                              },
                            }}
                          >
                            {/* Delete */}
                            <DeleteIcon />
                          </Button>
                        </Tooltip>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {/* </div> */}
          </Box>
        )}
        {selectedMenu === "GCP Monitoring" && (
          <GrafanaDashboard dashboardUrl={dashboardUrl} apiToken={"xyz"} />
        )}
        {selectedMenu === "AWS Monitoring" && (
          <AWSGrafanaDashboard dashboardUrl={dashboardUrl} apiToken={"xyz"} />
        )}
        {selectedMenu === "Azure Monitoring" && (
          <AzureGrafanaDashboard dashboardUrl={dashboardUrl} apiToken={"xyz"} />
        )}
        {/* {selectedMenu === "Admin Task Dashboard" && <UnderDevelopment />} */}
      </Box>
      <ChatBot />
      <Footer />
    </div>
  );
};

export default AdminDashboard;
