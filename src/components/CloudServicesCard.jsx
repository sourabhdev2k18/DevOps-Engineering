import React, { useState } from "react";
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

import ServiceModal from "./Modal";

const serviceBasedProvider = {
  "Amazon EKS": "AWS",
  "AWS ECR": "AWS",
  "AWS ECS Fargate": "AWS",
  GKE: "GCP",
  EC2: "AWS",
  "Compute Engine": "GCP",
  "Cloud Run": "GCP",
  "GCP GAR": "GCP",
  "GCP MIG": "GCP",
  "Cloud Function": "GCP",
  Lambda: "AWS",
  S3: "AWS",
  "cloud Storage": "GCP",
  "CloudFront (CDN)": "AWS",
  "Amazon VPC": "AWS",
  "Google VPC": "GCP",
  RDS: "AWS",
  "Google Cloud SQL": "GCP",
  "Virtual Machine": "Azure",
  "Blob Storage": "Azure",
  "Azure SQL": "Azure",
  VNET: "Azure",
  AKS: "Azure",
};

const ServicesCard = ({
  provider,
  selectedSevices,
  handleServiceSlectAction,
  showCheckBox,
}) => (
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
          border: selectedSevices.includes(provider.name)
            ? "2px solid #1ABC9C"
            : "2px solid #1ABC9C",
          cursor: "pointer",
          transition: "0.3s",
          mt: 1,
        }}
        onClick={() => handleServiceSlectAction(provider.name)}
      >
        <CardActionArea>
          <CardContent>
            <img src={provider.image} alt={provider.name} width="60" />
          </CardContent>
          <label>{provider.name}</label>
        </CardActionArea>
      </Card>
      {showCheckBox !== false && (
        <Checkbox
          sx={{
            right: "80px",
            color: "#1ABC9C",
            "&.Mui-checked": {
              color: "#1ABC9C",
            },
          }}
          checked={selectedSevices.includes(provider.name)}
          onChange={() => handleServiceSlectAction(provider.name)}
        />
      )}
    </Box>
  </Grid>
);

export default function CloudServicesCard({
  bgColor,
  cloudServices,
  selectedSevices,
  handleSelect,
  selectedMenu,
  buttonName,
  nextButtonName,
  previousButtonName,
  continueButtonName,
  continueButtonDisabled,
  handleContinueButtonAction,
  runningServices,
  selectedCloudProvider,
  handleSubmitButtonAction,
  // isPipelineTrigger,
  alertState,
  SetAlertState,
  role,
  setSelectedMenu,
  showCheckBox,
}) {
  const serviceCatalogOrder = [
    "Compute",
    "Storage",
    "Database",
    "Network",
    "Container",
  ];
  const currentIndex = serviceCatalogOrder.indexOf(selectedMenu);

  // Handler for Next button
  const handleNext = () => {
    if (currentIndex < serviceCatalogOrder.length - 1) {
      setSelectedMenu(serviceCatalogOrder[currentIndex + 1]);
    }
  };

  // Handler for Previous button (optional)
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedMenu(serviceCatalogOrder[currentIndex - 1]);
    }
  };
  // console.log("cloudProviders====", cloudProviders);
  // console.log("cloudPro=====", selectedCloudProvider);
  //console.log("selected menu=====CloudServicesCard===", selectedMenu);
  const [modalInputFields, SetModalInputFields] = useState({});
  const [modalState, SetModalState] = useState(false);
  const handleOpen = () => SetModalState(true);
  const handleClose = () => SetModalState(false);

  function handleServiceSelectAction(selectedService) {
    // Developer service Select Action
    console.log(
      "handleServiceSelectAction=== cloudServiceCard=====",
      selectedService
    );
    const categoty = serviceBasedProvider[selectedService];
    console.log("categoty---->", categoty);
    handleSelect(selectedService);
    if (role && role === "developer" && categoty === "AWS") {
      switch (selectedMenu) {
        case "Container":
          {
            selectedService === "AWS ECR"
              ? SetModalInputFields({
                  REGION: ["us-east-1"],
                  ECR_REPO_NAME: ["my-ecr-repo"],
                })
              : SetModalInputFields({
                  REGION: ["us-east-1"],
                  CLUSTER_NAME: ["prod-eks-cluster"],
                  NODE_GROUP_NAME: ["prod-node-group"],
                  DESIRED_SIZE: [1],
                  MAX_SIZE: [1],
                  MIN_SIZE: [1],
                  INSTANCE_TYPE: ["t3.medium"],
                });
          }
          break;
        case "Compute":
          {
            selectedService === "AWS ECS Fargate"
              ? SetModalInputFields({
                  REGION: ["us-east-1"],
                  VPC_CIDR: ["10.0.0.0/16"],
                  SUBNET_A_CIDR: ["10.0.1.0/24"],
                  SUBNET_B_CIDR: ["10.0.2.0/24"],
                  ECS_CLUSTER_NAME: ["example-cluster"],
                  ECS_SERVICE_NAME: ["example-service"],
                })
              : selectedService === "Lambda"
              ? SetModalInputFields({
                  REGION: ["us-east-1"],
                  LAMBDA_FUNCTION_NAME: ["ec2-scheduler-lambda"],
                })
              : SetModalInputFields({
                  REGION: ["us-east-1"],
                  INSTANCE_TYPE: ["t2.micro"],
                  INSTANCE_NAME: ["instance"],
                });
          }
          break;
        case "Storage":
          SetModalInputFields({
            REGION: ["us-east-1"],
            S3_BUCKET_NAME: ["my-unique-s3-bucket"],
          });
          break;
        case "Network":
          {
            selectedService === "CloudFront (CDN)"
              ? SetModalInputFields({
                  REGION: ["us-east-1"],
                  S3_BUCKET_NAME: ["aws-s3-buckets"],
                  CLOUDFRONT_COMMENT: ["My CloudFront Distribution"],
                })
              : SetModalInputFields({
                  REGION: ["us-east-1"],
                  VPC_NAME: ["devops-vpc"],
                  SUBNET_NAME: ["devops-subnet"],
                });
          }
          break;
        case "Database":
          SetModalInputFields({
            INSTANCE_NAME: ["my-rds-instance"],
            DB_USER: ["admin"],
            DB_PASSWORD: ["Password123"],
            DB_NAME: ["mydb"],
            REGION: ["us-east-1"],
          });
          break;
        default:
          console.log(`Sorry, we are out of ${selectedMenu}.`);
      }
      handleOpen();
    }

    // GCP services

    if (role && role === "developer" && categoty === "GCP") {
      switch (selectedMenu) {
        case "Container":
          // SetModalInputFields(["clusterName", "nodePoolName", "nodePoolSize"]);
          if (selectedService === "GCP GAR") {
            SetModalInputFields({
              REGION: ["us-central1"],
              REPOSITORY_NAME: ["abhishekkumar1402"],
            });
          } else
            SetModalInputFields({
              CLUSTER_NAME: ["my_cluster_1"],
              NODE_POOL_NAME: ["node_pool_1"],
              NODE_POOL_SIZE: [1, 2],
            });
          break;
        case "Compute":
          if (selectedService === "Cloud Function")
            SetModalInputFields({
              FUNCTION_NAME: ["cloud-function"],
              REGION: ["us-central1"],
            });
          else if (selectedService === "Cloud Run")
            SetModalInputFields({
              REGION: ["us-central1"],
              SERVICE_NAME: ["cloud-run-service"],
              CONTAINER_IMAGE: [
                "us-central1-docker.pkg.dev/idp-devops/abhishekkumar1402/node-app:latest",
              ],
              CONTAINER_PORT: [8000],
            });
          else if (selectedService === "GCP MIG") {
            SetModalInputFields({
              REGION: ["us-central1"],
              MIG_NAME: ["mig"],
              MACHINE_TYPE: ["e2-medium"],
            });
          } else
            SetModalInputFields({
              VM_NAME: ["vm-name", "ec2-vm"],
              MACHINE_TYPE: ["e2-micro", "e2-medium"],
            });
          break;
        case "Storage":
          SetModalInputFields({
            BUCKET_NAME: ["unique-bucket", "unique-bucket-2"],
            REGION: ["us-central1", "us-east1"],
          });
          break;
        case "Network":
          SetModalInputFields({
            VPC_NAME: ["custom-vpc", "custom-vpc-alt"],
            SUBNET_NAME: ["custom-subnet", "subnet-alt"],
            REGION: ["us-central1", "us-east1"],
          });
          break;
        case "Database":
          SetModalInputFields({
            INSTANCE_NAME: ["sql-instance", "sql-instance2"],
            DB_NAME: ["database", "database-alt"],
            REGION: ["us-central1", "us-east1"],
          });
          break;
        default:
          console.log(`Sorry, we are out of ${selectedMenu}.`);
      }
      handleOpen();
    }

    if (role && role === "developer" && categoty === "Azure") {
      switch (selectedMenu) {
        case "Container":
          SetModalInputFields({
            REGION: ["East US"],
            AKS_CLUSTER_NAME: ["dev-aks-cluster"],
            VNET_NAME: ["aks-vnet"],
            SUBNET_NAME: ["aks-subnet"],
            NODE_POOL_NAME: ["systempool"],
            NODE_COUNT: [1],
            MIN_COUNT: [1],
            MAX_COUNT: [1],
            VM_SIZE: ["Standard_B2s"],
          });
          break;
        case "Compute":
          SetModalInputFields({
            LOCATION: ["East US"],
            RESOURCE_GROUP_NAME: ["myvm-rg"],
            VM_NAME: ["myvm"],
            VM_SIZE: ["Standard_B1s"],
          });
          break;
        case "Storage":
          SetModalInputFields({
            LOCATION: ["East US"],
            STORAGE_ACCOUNT_NAME: ["myuniquestorageacct"],
          });
          break;
        case "Network":
          SetModalInputFields({
            REGION: ["East US"],
            VPC_NAME: ["devops-vnet"],
            SUBNET_NAME: ["public-subnet"],
          });
          break;
        case "Database":
          SetModalInputFields({
            DB_NAME: ["mydb"],
            ADMIN_USERNAME: ["azureuser"],
            ADMIN_PASSWORD: ["Password@123"],
            REGION: ["East US"],
          });
          break;
        default:
          console.log(`Sorry, we are out of ${selectedMenu}.`);
      }
      handleOpen();
    }
    // Super Admin Service Selection Action

    // Admin Service Selection Action
  }

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
        // marginLeft: "69px",
        maxWidth: "800px",
        // borderRadius: "12px",
        // boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
        backgroundColor: bgColor || "#fff",
        // border: "1px solid #1ABC9C",
      }}
    >
      <Toolbar />

      {selectedMenu === "Cloud Providers" && (
        <Typography
          variant="h6"
          sx={{ marginBottom: "59px", textAlign: "center", color: "#fff" }}
        >
          Please select your own cloud provider
        </Typography>
      )}

      {/* Modal */}
      <ServiceModal
        inputFields={modalInputFields}
        //inputFieldOptions ={Object.keys(modalInputFields)}
        selectedMenu={selectedMenu}
        modalState={modalState}
        handleClose={handleClose}
        selectedService={selectedSevices}
        SetAlertState={SetAlertState}
        // handleModalOnChange={handleModalOnChange}
        //handleModalSubmitButtonAction={handleModalSubmitButtonAction}
      />

      <Grid container spacing={2} justifyContent="center">
        {cloudServices.map(
          (provider) =>
            selectedCloudProvider.includes(provider.cloudProviderType) && (
              <ServicesCard
                key={provider.name}
                provider={provider}
                selectedSevices={selectedSevices}
                showCheckBox={showCheckBox}
                handleServiceSlectAction={handleServiceSelectAction}
              />
            )
        )}
      </Grid>

      {alertState && (
        <Alert
          severity={alertState.statusCode === 200 ? "success" : "error"}
          sx={{ position: "relative" }}
        >
          {alertState.message}
        </Alert>
      )}

      <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 10 }}>
        <Button
          variant="outlined"
          color="inherit"
          sx={{ color: "#1ABC9C" }}
          // sx={{
          //   backgroundColor: "#1ABC9C",
          //   color: "#fff",
          //   "&:hover": {
          //     backgroundColor: "#fff",
          //   },
          // }}
        >
          Cancel
        </Button>
        {previousButtonName && (
          <Button
            variant="contained"
            sx={{
              "&.Mui-disabled": {
                backgroundColor: "#8f8d8d",
                color: "#fff",
              },
              backgroundColor: "#3f9685",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#1ABC9C",
              },
            }}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            {previousButtonName}
          </Button>
        )}
        {nextButtonName && (
          <Button
            variant="contained"
            sx={{
              "&.Mui-disabled": {
                backgroundColor: "#8f8d8d",
                color: "#fff",
              },
              backgroundColor: "#3f9685",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#1ABC9C",
              },
            }}
            onClick={handleNext}
            disabled={currentIndex === serviceCatalogOrder.length - 1}
          >
            {nextButtonName}
          </Button>
        )}
        {continueButtonName && (
          <Button
            variant="contained"
            sx={{
              "&.Mui-disabled": {
                backgroundColor: "#8f8d8d",
                color: "#fff",
              },
              backgroundColor: "#3f9685",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#1ABC9C",
              },
            }}
            // onChange={() => handleContinueButtonAction(continueButtonName)}
            // onClick={handleNext}
            onClick={() => {
              handleContinueButtonAction(continueButtonName);
              handleNext();
            }}
            disabled={continueButtonDisabled}
          >
            {continueButtonName}
          </Button>
        )}
        <Button
          variant="contained"
          // color="primary"

          sx={{
            "&.Mui-disabled": {
              backgroundColor: "#8f8d8d",
              color: "#fff",
            },
            backgroundColor: "#3f9685",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#1ABC9C",
            },
          }}
          disabled={
            selectedSevices.length === 0 ||
            (runningServices && runningServices[selectedMenu] === "IN_PROGRESS")
          }
          onClick={() => handleSubmitButtonAction(buttonName)}
        >
          {buttonName}
        </Button>
      </Box>

      {runningServices && runningServices[selectedMenu] === "IN_PROGRESS" && (
        <Alert severity="error" sx={{ position: "relative", top: "20px" }}>
          Wait for sometime, the current pipeline is running!
        </Alert>
      )}
    </Box>
  );
}
