import React from "react";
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
} from "@mui/material";
import { triggerGitLab } from "../../api/index";
import { googleCloudIcon } from "../../utils/constant";
const JenkinsPipelineDeployForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log("Submit Data --- ", data);
    const token = sessionStorage.getItem("accessToken");
    const res = await triggerGitLab(token, {
      GOOGLE_PROJECT_ID: data.projectId,
      CLUSTER_NAME: data.clusterName,
      REGION: data.region,
      GIT_BRANCH: data.gitBranch,
      GIT_REPO: data.gitRepoUrl,
    }); // Testing
    console.log("Gitlab Pipeline Trigger Response --- ", res);
  };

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
        maxWidth: "400px",
        borderRadius: "12px",
        boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
      }}
      bgcolor={"#ECF5F2"}
    >
      {/* <Toolbar /> */}
      <img src={googleCloudIcon} alt={"GitHub"} width="25" />
      <Typography
        variant="h6"
        // sx={{ marginBottom: "59px", textAlign: "center" }}
      >
        Enter Gitlab Pipeline Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormControl fullWidth margin="normal" error={!!errors.projectId}>
          <InputLabel>Project ID</InputLabel>
          <Controller
            name="projectId"
            control={control}
            defaultValue=""
            rules={{ required: "Project ID is required" }}
            render={({ field }) => (
              <Select {...field} label="Google Project ID" fullWidth>
                <MenuItem value="idp-project-deploy-455506">
                  idp-project-deploy-455506
                </MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal" error={!!errors.clusterName}>
          <InputLabel>Cluster Name</InputLabel>
          <Controller
            name="clusterName"
            control={control}
            defaultValue=""
            rules={{ required: "Cluster Name is required" }}
            render={({ field }) => (
              <Select {...field} label="Cluster Name" fullWidth>
                <MenuItem value="first-cluster">first-cluster</MenuItem>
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
              <Select {...field} label="Region" fullWidth>
                <MenuItem value="us-central1-a">us-central1-a</MenuItem>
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
              <Select {...field} label="Git Branch" fullWidth>
                <MenuItem value="master">master</MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth margin="normal" error={!!errors.gitRepoUrl}>
          {/* <InputLabel>Git Repository URL</InputLabel> */}
          <Controller
            name="gitRepoUrl"
            control={control}
            defaultValue=""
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
        <Box display="flex" justifyContent="center" mt={2}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default JenkinsPipelineDeployForm;
