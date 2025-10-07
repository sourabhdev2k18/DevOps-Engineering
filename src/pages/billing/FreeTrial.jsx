import React from "react";
// import { Progress } from "react-circle-progress-bar";

const FreeTrial = () => (
  <>
    <h2>
      <span>Free Trial</span>
    </h2>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "50px",
      }}
    >
      {/* <Progress
        progress={75}
        style={{ width: "200px", height: "200px" }}
        strokeWidth={5}
        gradient={[
          { stop: 0.0, color: "#00bc9b" },
          { stop: 1, color: "#5eaefd" },
        ]}
        hideBall={false}
        hideValue={false}
        subtitle="Free trial credit"
      />
      <Progress
        progress={25}
        style={{ width: "200px", height: "200px" }}
        strokeWidth={5}
        gradient={[
          { stop: 0.0, color: "#00bc9b" },
          { stop: 1, color: "#5eaefd" },
        ]}
        hideBall={false}
        hideValue={false}
        subtitle="Days remaining"
      /> */}
    </div>
  </>
);

export default FreeTrial;
