import style from "./GrafanaDashboard.module.css";
import logo from "../../../../public/intelliswiftLogo.png";
import Collapsible from "react-collapsible";
import { BsChevronDown } from "react-icons/bs";
import {
  GcpNodes,
  GcpGlobalCpuUsage,
  GcpPod,
  GcpContainer,
  GcpKubernetesResourceCount,
  GcpRAMUsage,
  GcpCPUUsage,
  GcpGlobalRAMUsage,
  GcpCephClusterStorage,
  GCPCapacity,
  GCPAveragePG,
  GCPObjects,
  GcpOSDStatus,
  GcpMemoryUtilizationByInstance,
  GcpCPUUtilizationByInstance,
  GcpGlobalNetworkUtilizationByDevice,
  GcpNetworkSaturation,
  GcpClusterCUPUtilization,
  GcpClusterMemoryUtilization,
} from "../../../utils/constant";

const GrafanaDashboard = () => {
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
          GCP Monitoring Dashboard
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
            <div className={style.flexItem}>
              <iframe
                src={GcpPod}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpContainer}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpNodes}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpRAMUsage}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpCPUUsage}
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
                src={GcpGlobalCpuUsage}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpGlobalRAMUsage}
                width="100%"
                height="200"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItem}>
              <iframe
                src={GcpKubernetesResourceCount}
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
                src={GcpGlobalNetworkUtilizationByDevice}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemNetWork}>
              <iframe
                src={GcpNetworkSaturation}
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
                src={GCPCapacity}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GCPAveragePG}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GCPObjects}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GcpOSDStatus}
                width="100%"
                height="220"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GcpCephClusterStorage}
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
                src={GcpClusterCUPUtilization}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GcpClusterMemoryUtilization}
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
                src={GcpCPUUtilizationByInstance}
                width="100%"
                height="230"
                frameborder="0"
              ></iframe>
            </div>
            <div className={style.flexItemResource}>
              <iframe
                src={GcpMemoryUtilizationByInstance}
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

export default GrafanaDashboard;
