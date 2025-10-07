export default function SideBarMenu() {
  return (
    <Box sx={{ height: "100%", display: "flex" }}>
      <Drawer
        anchor="left"
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={handleDrawerToggle}
        sx={{
          width: isMobile ? "auto" : drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            // position: "relative",
            // border: "1px solid green",
            height: "100vh",
            top: "10.5%",
            backgroundColor: "#F2F5FA",
          },
        }}
      >
        <Toolbar />
        {drawer}
      </Drawer>

      {/* Notification Drawer */}

      <Notification
        toggleDrawer={toggleDrawer}
        pipelineData={pipelineData}
        open={open}
      />

      {/* Main Content */}
      {selectedMenu === "Cloud Providers" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={cloudProviders}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          buttonName="Next"
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          setSelectedMenu={setSelectedMenu}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}

      {selectedMenu === "Container" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={container}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          buttonName="Submit"
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          setQueueUrl={setQueueUrl}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}

      {selectedMenu === "Compute" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={compute}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          buttonName="Submit"
          setQueueUrl={setQueueUrl}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}

      {selectedMenu === "Storage" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={storage}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          buttonName="Submit"
          setQueueUrl={setQueueUrl}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}

      {selectedMenu === "Network" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={network}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          buttonName="Submit"
          setQueueUrl={setQueueUrl}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}

      {selectedMenu === "Database" && (
        <CloudComponent
          isMobile={isMobile}
          drawerWidth={drawerWidth}
          cloudProviders={database}
          selectedProviders={selectedProviders}
          handleSelect={handleSelect}
          selectedMenu={selectedMenu}
          // handleButtonAction={handleButtonAction}
          isPipelineTrigger={isPipelineTrigger}
          buttonName="Submit"
          setQueueUrl={setQueueUrl}
          runningInfra={runningInfra}
          cloudPro={cloudPro}
        />
      )}
    </Box>
  );
}
