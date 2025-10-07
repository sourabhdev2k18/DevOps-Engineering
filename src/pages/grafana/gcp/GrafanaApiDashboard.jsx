import React, { useEffect, useState } from "react";
import { Responsive, WidthProvider } from "react-grid-layout";
// import { Card, CardContent } from "@/components/ui/card";
// import { Card, CardContent } from "../components/ui/card"; // Adjust the path as needed

import { getGcpGrafana } from "../../../api/index";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

const GrafanaApiDashboard = () => {
  const [panels, setPanels] = useState([]);

  useEffect(() => {
    // Simulating API response from the provided JSON structure
    // const dashboardData = require("./dashboardData.json"); // Place your JSON into this file
    const fetchData = async () => {
      const token = sessionStorage.getItem("accessToken");
      const dashboardData = await getGcpGrafana(token);
      console.log("GCP Grafana Data:", dashboardData.data);
      console.log("GCP Grafana Data:", dashboardData.data.dashboard.panels);

      setPanels(dashboardData.data.dashboard.panels);
    };

    fetchData();
  }, []);

  const renderPanel = (panel) => {
    const commonStyles = {
      borderRadius: "0.75rem",
      backgroundColor: "#1e1e2f",
      color: "#ffffff",
      padding: "1rem",
      height: "100%",
    };

    switch (panel.type) {
      case "stat":
        return (
          <div style={commonStyles}>
            {/* <CardContent> */}
            <h2 className="text-xl font-bold">{panel.title}</h2>
            <p className="text-4xl mt-4">
              {panel.targets[0]?.legendFormat || "--"}
            </p>
            {/* </CardContent> */}
          </div>
        );
      case "bargauge":
        return (
          <div style={commonStyles}>
            {/* <CardContent> */}
            <h2 className="text-xl font-bold mb-4">{panel.title}</h2>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart
                data={[
                  { name: "A", value: Math.random() * 100 },
                  { name: "B", value: Math.random() * 100 },
                ]}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
            {/* </CardContent> */}
          </div>
        );
      case "timeseries":
        return (
          <div style={commonStyles}>
            {/* <CardContent> */}
            <h2 className="text-xl font-bold mb-4">{panel.title}</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={[
                  { name: "t1", value: Math.random() * 100 },
                  { name: "t2", value: Math.random() * 100 },
                ]}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
            {/* </CardContent> */}
          </div>
        );
      default:
        return (
          <div style={commonStyles}>
            {/* <CardContent> */}
            <h2 className="text-xl font-bold">{panel.title}</h2>
            <p className="text-sm mt-2 text-gray-400">
              Panel type: {panel.type}
            </p>
            {/* </CardContent> */}
          </div>
        );
    }
  };

  const layouts = {
    lg: panels
      .filter((panel) => panel && panel.id !== undefined)
      .map((panel, idx) => ({
        i: String(panel.id),
        x:
          typeof panel.gridPos?.x === "number"
            ? panel.gridPos.x
            : (idx % 6) * 4,
        y:
          typeof panel.gridPos?.y === "number"
            ? panel.gridPos.y
            : Math.floor(idx / 6) * 4,
        w: typeof panel.gridPos?.w === "number" ? panel.gridPos.w : 6,
        h: typeof panel.gridPos?.h === "number" ? panel.gridPos.h : 4,
      })),
    md: panels
      .filter((panel) => panel && panel.id !== undefined)
      .map((panel, idx) => ({
        i: String(panel.id),
        x: (idx % 2) * 12,
        y: Math.floor(idx / 2) * 6,
        w: 12,
        h: 6,
      })),
    sm: panels
      .filter((panel) => panel && panel.id !== undefined)
      .map((panel, idx) => ({
        i: String(panel.id),
        x: 0,
        y: idx * 6,
        w: 12,
        h: 6,
      })),
    xs: panels
      .filter((panel) => panel && panel.id !== undefined)
      .map((panel, idx) => ({
        i: String(panel.id),
        x: 0,
        y: idx * 8,
        w: 6,
        h: 8,
      })),
  };

  return (
    <div
      className="p-4 bg-[#0e0e1a] min-h-screen"
      style={{ overflow: "auto", width: "100vw", height: "100vh" }}
    >
      <h1 className="text-3xl text-white font-semibold mb-6">
        K3S with Rook Global Overview
      </h1>
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
        cols={{ lg: 24, md: 24, sm: 12, xs: 6 }}
        rowHeight={30}
        isDraggable={false}
        isResizable={false}
        autoSize={true}
        compactType="vertical"
        useCSSTransforms={true}
      >
        {panels
          .filter((panel) => panel && panel.id !== undefined)
          .map((panel) => (
            <div key={panel.id}>{renderPanel(panel)}</div>
          ))}
      </ResponsiveGridLayout>
    </div>
  );
};

export default GrafanaApiDashboard;
