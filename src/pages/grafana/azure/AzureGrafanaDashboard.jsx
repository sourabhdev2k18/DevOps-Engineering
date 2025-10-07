import style from "./AzureGrafanaDashboard.module.css";
import logo from "../../../../public/intelliswiftLogo.png";
import Collapsible from "react-collapsible";
import { BsChevronDown } from "react-icons/bs";
import {
  AzureNodes,
  AzureGlobalCpuUsage,
  AzurePod,
  AzureContainer,
  AzureKubernetesResourceCount,
  AzureRAMUsage,
  AzureCPUUsage,
  AzureGlobalRAMUsage,
  AzureCephClusterStorage,
  AzureCapacity,
  AzureAveragePG,
  AzureObjects,
  AzureOSDStatus,
  AzureMemoryUtilizationByInstance,
  AzureCPUUtilizationByInstance,
  AzureGlobalNetworkUtilizationByDevice,
  AzureNetworkSaturation,
  AzureClusterCUPUtilization,
  AzureClusterMemoryUtilization,
} from "../../../utils/constant";

const AzureGrafanaDashboard = () => {
  return (
    <>
      <div
        className={style.parentContainer}
        style={{
          height: "90vh",
          width: "100vw",
          overflow: "auto",
          boxSizing: "border-box",
          padding: 0,
          margin: 0,
        }}
      >
        <h2
          style={{ textAlign: "right", marginTop: "10px", paddingLeft: "10px" }}
        >
          <img src={logo} alt="Intelliswift Logo" />
        </h2>
        <h1 style={{ textAlign: "center", color: "#fff" }}>
          Azure Monitoring Dashboard
        </h1>
        <Collapsible
          trigger={[
            "Kubernetes Overview ",
            <BsChevronDown key="icon" size={20} />,
          ]}
          open={true}
          triggerTagName="h2"
          triggerStyle={{ color: "#fff", paddingLeft: "5px" }}
        >
          {/* <h2 style={{ textAlign: 'left', paddingLeft: '5px', color:'#536976'}}>  
        Kubernetes Overview        
      </h2> */}

          <div className={style.flexContainer} style={{ paddingRight: "5px" }}>
            {/* <div className={style.flexItem}>
              <iframe
                src="https://172.20.3.42:8084/applications?showFavorites=false&proj=&sync=&autoSync=&health=&namespace=&cluster=&labels="
                width="20%"
                height="200"
                frameborder="0"
              ></iframe>
            </div> */}
            <div className={style.flexItem}>
              <iframe
                src={AzurePod}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureContainer}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureNodes}
                // width="210"
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureRAMUsage}
                // width="300"
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureCPUUsage}
                // width="300"
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
          </div>

          <div
            className={style.flexContainer}
            style={{ paddingTop: "10px", paddingRight: "5px" }}
          >
            <div className={style.flexItem}>
              <iframe
                src={AzureGlobalCpuUsage}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureGlobalRAMUsage}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={AzureKubernetesResourceCount}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
          </div>

          <hr
            style={{
              border: "1px solid #000",
              width: "90%",
              margin: "20px auto",
            }}
          />
        </Collapsible>
        {/* <h2 style={{ textAlign: 'left', paddingLeft: '5px', color: '#ad5389'}}>  
        Network Overview        
      </h2> */}
        <Collapsible
          trigger={[
            "Network Overview ",
            <BsChevronDown key="icon" size={20} />,
          ]}
          open={false}
          triggerTagName="h2"
          triggerStyle={{ color: "#fff", paddingLeft: "5px" }}
        >
          <div className={style.flexContainer} style={{ paddingRight: "5px" }}>
            <div className={style.flexItemNetWork}>
              <iframe
                src={AzureGlobalNetworkUtilizationByDevice}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemNetWork}>
              <iframe
                src={AzureNetworkSaturation}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
          </div>

          <hr
            style={{
              border: "1px solid #000",
              width: "90%",
              margin: "20px auto",
            }}
          />
        </Collapsible>
        {/* <h2 style={{ textAlign: 'left', paddingLeft: '5px', color: '#20002c'}}>  
        Resource Overview        
      </h2> */}
        <Collapsible
          trigger={[
            "Resource Overview ",
            <BsChevronDown key="icon" size={20} />,
          ]}
          open={false}
          triggerTagName="h2"
          triggerStyle={{ color: "#fff", paddingLeft: "5px" }}
        >
          <div
            className={style.flexContainer}
            style={{ paddingRight: "5px", paddingTop: "10px" }}
          >
            <div className={style.flexItemResource}>
              <iframe
                src={AzureCapacity}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureAveragePG}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureObjects}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureOSDStatus}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureCephClusterStorage}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
          </div>

          <div
            className={style.flexContainer}
            style={{ paddingRight: "5px", paddingTop: "10px" }}
          >
            <div className={style.flexItemResource}>
              <iframe
                src={AzureClusterCUPUtilization}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureClusterMemoryUtilization}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
          </div>
          <div
            className={style.flexContainer}
            style={{ paddingTop: "10px", paddingBottom: "10px" }}
          >
            <div className={style.flexItemResource}>
              <iframe
                src={AzureCPUUtilizationByInstance}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={AzureMemoryUtilizationByInstance}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
          </div>
        </Collapsible>
      </div>
    </>
  );
};

export default AzureGrafanaDashboard;
