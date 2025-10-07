import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Button,
  Box,
  Toolbar,
  Typography,
  Alert,
} from "@mui/material";
import { triggerAwsJenkins } from "../../api/index";
import { awsIcon } from "../../utils/constant";
const AwsJenkinsPipelineDeployForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isPipelineTrigger, setIsPipelineTrigger] = useState(false);
  const onSubmit = async (data) => {
    setIsPipelineTrigger(true);
    console.log("Submit Data --- ", data);
    const token = sessionStorage.getItem("accessToken");
    const res = await triggerAwsJenkins(token, {
      // GOOGLE_PROJECT_ID: data.projectId,
      REGION: data.region,
      CLUSTER_NAME: data.clusterName,
      GIT_BRANCH: data.gitBranch,
      GIT_URL: data.gitRepoUrl,
    }); // Testing
    console.log("Jenkins Pipeline Trigger Response --- ", res);
  };

  useEffect(() => {
    setTimeout(() => setIsPipelineTrigger(false), 5000);
  }, [isPipelineTrigger]);

  return (
    <Box
      //   component="main"
      sx={{
        flexGrow: 1,
        p: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        // marginTop: "50px",
        // marginLeft: "400px",
        // height: "100px",
        maxWidth: "350px",
        borderRadius: "12px",
        boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
      }}
      bgcolor={"#ECF5F2"}
      // bgcolor={"#FFF"}
    >
      <img src={awsIcon} alt={"GitHub"} width="25" />
      {/* <Toolbar /> */}
      <Typography variant="h6" sx={{ textAlign: "center" }}>
        Enter Jenkins Pipeline Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* <FormControl fullWidth margin="normal" error={!!errors.projectId}>
          <InputLabel>Google Project ID</InputLabel>
          <Controller
            name="projectId"
            control={control}
            defaultValue=""
            rules={{ required: "Project ID is required" }}
            render={({ field }) => (
              <Select {...field} label="Google Project ID">
                <MenuItem value="idp-project-deploy-455506">
                  idp-project-deploy-455506
                </MenuItem>
              </Select>
            )}
          />
        </FormControl> */}

        <FormControl fullWidth margin="normal" error={!!errors.clusterName}>
          <InputLabel>Cluster Name</InputLabel>
          <Controller
            name="clusterName"
            control={control}
            defaultValue=""
            rules={{ required: "Cluster Name is required" }}
            render={({ field }) => (
              <Select {...field} label="Cluster Name">
                <MenuItem value="prod-eks-cluster">prod-eks-cluster</MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal" error={!!errors.region}>
          <InputLabel>Region</InputLabel>
          <Controller
            name="region"
            control={control}
            defaultValue=""
            rules={{ required: "Region is required" }}
            render={({ field }) => (
              <Select {...field} label="Region">
                <MenuItem value="us-east-1">us-east-1</MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal" error={!!errors.gitBranch}>
          <InputLabel>Git Branch</InputLabel>
          <Controller
            name="gitBranch"
            control={control}
            defaultValue=""
            rules={{ required: "Git Branch is required" }}
            render={({ field }) => (
              <Select {...field} label="Git Branch">
                <MenuItem value="aws">aws</MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal" error={!!errors.gitRepoUrl}>
          {/* <InputLabel>Git Repository URL</InputLabel> */}
          <Controller
            name="gitRepoUrl"
            control={control}
            // defaultValue=""
            rules={{ required: "Git Repository URL is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Git Repository URL"
                variant="outlined"
              />
            )}
          />
        </FormControl>
        {isPipelineTrigger === true && (
          <Alert
            severity={isPipelineTrigger ? "success" : "error"}
            sx={{ textAlign: "center" }}
          >
            {isPipelineTrigger
              ? "Pipeline triggered Successfully."
              : "Failed To Trigger Pipeline."}
          </Alert>
        )}
        <Box display="flex" justifyContent="center" mt={2}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default AwsJenkinsPipelineDeployForm;
