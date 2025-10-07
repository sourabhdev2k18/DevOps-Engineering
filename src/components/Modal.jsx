import React, { useState } from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

import {
  Box,
  Button,
  Modal,
  Typography,
  Divider,
  TextField,
} from "@mui/material";

import {
  createDeveloperConfiguration,
  deleteAllowedServices,
} from "../api/index";

export default function ServiceModal({
  selectedMenu,
  inputFields,
  // inputFieldOptions,
  modalState,
  handleClose,
  selectedService,
  SetAlertState,
  // handleModalOnChange,
  // handleModalSubmitButtonAction,
}) {
  // console.log("selectedService===MOdal==", selectedService);

  // const [userInput, SetUserInput] = useState({});

  const [formData, setFormData] = useState({});

  // useEffect(() => {
  //   const initialForm = {};
  //   inputFields.forEach((field) => {
  //     initialForm[field] = ""; // Default to empty
  //   });
  //   setFormData(initialForm);
  // }, [inputFields]);

  const handleModalInputOnChange = (inputField, value) => {
    setFormData((prev) => ({
      ...prev,
      [inputField]: value,
    }));
  };

  async function handleModalSubmitButtonAction() {
    try {
      const servicename = selectedService.length && selectedService[0];
      let reqBody = {
        serviceType: selectedMenu,
        serviceName: selectedService.length && selectedService[0],
        serviceConfig: {},
      };

      const serviceBasedProvider = {
        "Amazon EKS": "AWS",
        "AWS ECR": "AWS",
        "AWS ECS Fargate": "AWS",
        GKE: "GCP",
        EC2: "AWS",
        "Compute Engine": "GCP",
        "Cloud Run": "GCP",
        Lambda: "AWS",
        "GCP GAR": "GCP",
        "GCP MIG": "GCP",
        "Cloud Function": "GCP",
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
      const token = sessionStorage.getItem("accessToken");
      const serviceDeleted = await deleteAllowedServices(
        token,
        reqBody.serviceName
      );
      console.log("serviceDeleted", serviceDeleted);
      const categoty = serviceBasedProvider[selectedService];

      console.log("formData====", formData);
      if (selectedMenu === "Container" && categoty === "GCP") {
        if (servicename === "GCP GAR") {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP GAR",
            region: formData.REGION,
            repositoryName: formData.REPOSITORY_NAME,
          };
        } else {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP Cluster",
            clusterName: formData.CLUSTER_NAME,
            nodePoolName: formData.NODE_POOL_NAME,
            nodePoolSize: formData.NODE_POOL_SIZE,
          };
        }
      } else if (selectedMenu === "Compute" && categoty === "GCP") {
        if (servicename === "Cloud Function") {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP Cloud Function",
            region: formData.REGION,
            functionName: formData.FUNCTION_NAME,
          };
        } else if (servicename === "Cloud Run") {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP Cloud Run",
            region: formData.REGION,
            serviceName: formData.SERVICE_NAME,
            containerImage: formData.CONTAINER_IMAGE,
            containerPort: formData.CONTAINER_PORT,
          };
        } else if (servicename === "GCP MIG") {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP MIG",
            region: formData.REGION,
            migName: formData.MIG_NAME,
            machineType: formData.MACHINE_TYPE,
          };
        } else {
          reqBody.serviceConfig = {
            pipelineName: "Create GCP Vms",
            machineType: formData.MACHINE_TYPE,
            vmName: formData.VM_NAME,
          };
        }
      } else if (selectedMenu === "Storage" && categoty === "GCP") {
        reqBody.serviceConfig = {
          pipelineName: "Create GCP Storage",
          bucketName: formData.BUCKET_NAME,
          regionName: formData.REGION,
        };
      } else if (selectedMenu === "Network" && categoty === "GCP") {
        reqBody.serviceConfig = {
          pipelineName: "Create GCP Networking",
          vpcName: formData.VPC_NAME,
          subnetName: formData.SUBNET_NAME,
          regionName: formData.REGION,
        };
      } else if (selectedMenu === "Database" && categoty === "GCP") {
        reqBody.serviceConfig = {
          pipelineName: "Create GCP Database",
          instanceName: formData.INSTANCE_NAME,
          dbName: formData.DB_NAME,
          regionName: formData.REGION,
        };
      }

      // aws services

      if (selectedMenu === "Container" && categoty === "AWS") {
        if (servicename === "AWS ECR") {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS ECR",
            regionName: formData.REGION,
            EcrRepoName: formData.ECR_REPO_NAME,
          };
        } else {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS EKS_Cluster",
            regionName: formData.REGION,
            clusterName: formData.CLUSTER_NAME,
            nodeGroupName: formData.NODE_GROUP_NAME,
            desiredSize: formData.DESIRED_SIZE,
            maxSize: formData.MAX_SIZE,
            minSize: formData.MIN_SIZE,
            instanceType: formData.INSTANCE_TYPE,
          };
        }
      } else if (selectedMenu === "Compute" && categoty === "AWS") {
        if (servicename === "AWS ECS Fargate") {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS ECS Fargate",
            regionName: formData.REGION,
            VpcCidr: formData.VPC_CIDR,
            SubnetAcidr: formData.SUBNET_A_CIDR,
            SubnetBcIdr: formData.SUBNET_B_CIDR,
            EcsClusterName: formData.ECS_CLUSTER_NAME,
            EcsServiceName: formData.ECS_SERVICE_NAME,
          };
        } else if (servicename === "Lambda") {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS lambda Function",
            regionName: formData.REGION,
            LambdaFunctionName: formData.LAMBDA_FUNCTION_NAME,
          };
        } else {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS_Instance",
            regionName: formData.REGION,
            instanceType: formData.INSTANCE_TYPE,
            instanceName: formData.INSTANCE_NAME,
          };
        }
      } else if (selectedMenu === "Storage" && categoty === "AWS") {
        reqBody.serviceConfig = {
          pipelineName: "Create AWS Storage",
          regionName: formData.REGION,
          bucketName: formData.S3_BUCKET_NAME,
        };
      } else if (selectedMenu === "Network" && categoty === "AWS") {
        if (servicename === "CloudFront (CDN)") {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS Cloudfront",
            regionName: formData.REGION,
            bucketName: formData.S3_BUCKET_NAME,
            cloudfrontComment: formData.CLOUDFRONT_COMMENT,
          };
        } else {
          reqBody.serviceConfig = {
            pipelineName: "Create AWS Networking",
            regionName: formData.REGION,
            vpcName: formData.VPC_NAME,
            subnetName: formData.SUBNET_NAME,
          };
        }
      } else if (selectedMenu === "Database" && categoty === "AWS") {
        reqBody.serviceConfig = {
          pipelineName: "Create AWS RDS_SQL",
          instanceName: formData.INSTANCE_NAME,
          dbUser: formData.DB_USER,
          dbPassword: formData.DB_PASSWORD,
          dbName: formData.DB_NAME,
          regionName: formData.REGION,
        };
      }

      // azure services

      if (selectedMenu === "Container" && categoty === "Azure") {
        reqBody.serviceConfig = {
          pipelineName: "Create Azure Cluster",
          regionName: formData.REGION,
          clusterName: formData.AKS_CLUSTER_NAME,
          vNetName: formData.VNET_NAME,
          subNetName: formData.SUBNET_NAME,
          nodePoolName: formData.NODE_POOL_NAME,
          nodeCount: formData.NODE_COUNT,
          minCount: formData.MIN_COUNT,
          maxCount: formData.MAX_COUNT,
          vmSize: formData.VM_SIZE,
        };
      } else if (selectedMenu === "Compute" && categoty === "Azure") {
        reqBody.serviceConfig = {
          pipelineName: "Creates Azure VM",
          locationName: formData.LOCATION,
          resourceGroupName: formData.RESOURCE_GROUP_NAME,
          vmName: formData.VM_NAME,
          vmSize: formData.VM_SIZE,
        };
      } else if (selectedMenu === "Storage" && categoty === "Azure") {
        reqBody.serviceConfig = {
          pipelineName: "Create Azure Storage",
          locationName: formData.LOCATION,
          storageAccountName: formData.STORAGE_ACCOUNT_NAME,
        };
      } else if (selectedMenu === "Network" && categoty === "Azure") {
        reqBody.serviceConfig = {
          pipelineName: "Create Azure Networking",
          regionName: formData.REGION,
          vpcName: formData.VPC_NAME,
          subnetName: formData.SUBNET_NAME,
        };
      } else if (selectedMenu === "Database" && categoty === "Azure") {
        reqBody.serviceConfig = {
          pipelineName: "Create Azure AzureSQL",
          dbName: formData.DB_NAME,
          adminUser: formData.ADMIN_USERNAME,
          adminPassword: formData.ADMIN_PASSWORD,
          regionName: formData.REGION,
        };
      }

      handleClose();
      const res = await createDeveloperConfiguration(token, reqBody);

      console.log("res=====", res);
      if (res.status == 200) {
        SetAlertState({
          statusCode: res.status,
          message: "Service Configuration Created Successfully  !",
        });
      }
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      SetAlertState({
        statusCode: error?.status || 400,
        message: "Failed To Create Service Configuration !",
      });
    }
  }

  return (
    <div>
      <Modal
        open={modalState}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            // backgroundColor: "#2E3A4F",
            overflowY: "auto",
            height: "60vh",
          }}
        >
          <Typography id="modal-title" variant="h6" component="h2">
            {selectedMenu} Configuration
          </Typography>
          <Divider />
          {/* {inputFields.map((inputField) => (
            <TextField
              sx={{ mt: 3 }}
              label={inputField}
              name={inputField}
              onChange={(event) =>
                handleModalInputOnChange(inputField, event.target.value)
              }
              fullWidth
            />
          ))} */}

          {/* {inputFields.map((inputField) => (
            <FormControl sx={{ mt: 3 }} fullWidth key={inputField}>
              <InputLabel>
                {inputField
                  .replace(/_/g, " ")
                  .toLowerCase()
                  .replace(/(^|\s)\S/g, (l) => l.toUpperCase())}
              </InputLabel>
              <Select
                label={inputField}
                name={inputField}
                value={formData[inputField] || ""}
                onChange={(event) =>
                  handleModalInputOnChange(inputField, event.target.value)
                }
              >
                {inputFieldOptions[inputField]?.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ))} */}

          {Object.keys(inputFields).map((inputField) => (
            <FormControl sx={{ mt: 3 }} fullWidth key={inputField}>
              <InputLabel>
                {inputField
                  .replace(/_/g, " ")
                  .toLowerCase()
                  .replace(/(^|\s)\S/g, (l) => l.toUpperCase())}
              </InputLabel>
              <Select
                label={inputField}
                name={inputField}
                value={formData[inputField] || ""}
                onChange={(event) =>
                  handleModalInputOnChange(inputField, event.target.value)
                }
              >
                {console.log(
                  "inputFields[inputField]====",
                  inputFields[inputField]
                )}
                {inputFields[inputField]?.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ))}

          {/* <Divider sx={{ mt: 3 }} /> */}

          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 3 }}
            onClick={() => {
              handleClose();
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 3, left: "152px" }}
            // onClick={() => {
            //   alert("Button inside modal clicked!");
            //   handleClose();
            // }}
            onClick={handleModalSubmitButtonAction}
          >
            Submit
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
