import { API_BASE_URL } from "../utils/constant";

import axios from "axios";

export const getBilling = (token) =>
  axios.get(
    // `${API_BASE_URL}/api/billing`,
    // {
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${token}`,
    //   },
    // }
        `${API_BASE_URL}/api/googleApiBilling`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const getTotalCost = (token) =>
  axios.get(
        `${API_BASE_URL}/api/gcpTotalCost`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

    export const getCredit = (token) =>
  axios.get(
        `${API_BASE_URL}/api/getCredit`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

    export const getGcpReport = (token) =>
  axios.get(
        `${API_BASE_URL}/api/gcpReport`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const getBigQuery = (token) =>
  axios.get(
        `${API_BASE_URL}/api/bigquery`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const loginUser = ({ email, password }) =>
  axios.post(`${API_BASE_URL}/api/login`, { username: email, password });

export const signupUser = ({ email, password }) =>
  axios.post(`${API_BASE_URL}/api/register`, { username: email, password });

export const configureCloudProvider = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/gcp`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const configureCloudProviderForAWS = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/aws`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const saveAllowedServices = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/allowed-services`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const getAllowedServices = (token) =>
  axios.get(
    `${API_BASE_URL}/api/allowed-services`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const deleteAllowedServices = (token, serviceId) =>
  axios.delete(
    `${API_BASE_URL}/api/allowed-services/${serviceId}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const configureCloudProviderForAzure = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/azure`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const triggerGitHub = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/github`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

    export const triggerGitLab = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/gitlab`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const triggerJenkins = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/jenkins`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const triggerAwsJenkins = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/awsjenkins`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

export const triggerAwsGitHub = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/awsGithub`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

export const triggerAwsGitLab = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/awsGitlab`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

export const billingInfo = (token) =>
  axios.get(
    `${API_BASE_URL}/api/googleApiBilling`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const awsBillingInfo = (token) =>
  axios.get(
    `${API_BASE_URL}/api/awsBillingApi`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

    export const awsCostDetails = (token) =>
  axios.get(
    `${API_BASE_URL}/api/awsCostDetailApi`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const pollBuildStagesStatus = (buildUrl, token) =>
  axios.get(
    `${API_BASE_URL}/api/gcp/build/stages?buildUrl=${encodeURIComponent(
      buildUrl
    )}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const getBuildUrl = (queueUrl, token) =>
  axios.get(
    `${API_BASE_URL}/api/gcp/status?queueUrl=${encodeURIComponent(queueUrl)}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const createServiceAllowedAccess = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/super-admin-service-access`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

export const getServiceAllowedAccess = (token, reqParam) =>
  axios.get(
    `${API_BASE_URL}/api/super-admin-service-access`,
    {
      params: reqParam,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  export const createDeveloperConfiguration = (token, reqBody) =>
    axios.post(`${API_BASE_URL}/api/developer-service-config`, reqBody, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });


    export const getDeveloperRequestConfig = (token, reqParam) =>
      axios.get(
        `${API_BASE_URL}/api/developer-service-config`,
        {
          params: reqParam,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

    export const deleteDeveloperRequestConfig = (token, reqParam) =>
      axios.delete(
        `${API_BASE_URL}/api/delete-developer-service-config`,
        {
          params: reqParam,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      export const deleteSuperAdminConfig = (token, reqParam) =>
      axios.delete(
        `${API_BASE_URL}/api/delete-super-admin-service-config`,
        {
          params: reqParam,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

  export const triggerChatBot = (token, reqBody) =>
  axios.post(`${API_BASE_URL}/api/devops`, reqBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  export const getGcpGrafana = (token) =>
  axios.get(
        `${API_BASE_URL}/api/gcp/graphana`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  // export const getAiPredictibility = (token) =>
  // axios.get(
  //       `${API_BASE_URL}/api/ai/predictibility`,
  //   {
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${token}`,
  //     },
  //   }
  // );

      // export const triggerChatBot = (token, reqParam) =>
      // axios.get(
      //   `https://mocki.io/v1/1431d615-a00d-4618-ac94-f06011193a12`,
      //   {
      //     params: reqParam,
      //   },
      //   {
      //     headers: {
      //       "Content-Type": "application/json",
      //       Authorization: `Bearer ${token}`,
      //     },
      //   }
      // );
      