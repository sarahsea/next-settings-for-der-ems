"use client";
import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  LinearProgress,
  Fab,
  Collapse,
} from "@mui/material";
import {
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  WbSunny as SolarIcon,
  Air as WindIcon,
  Battery90 as BatteryIcon,
  ElectricBolt as ElectricIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";

// Mock data for energy sites
const energySites = [
  {
    id: "site-001",
    name: "Solar Farm Alpha",
    location: "Desert Valley",
    type: "Solar PV",
    capacity: "12.5 MW",
    generation: "11.2 MW",
    efficiency: 89.6,
    status: "operational",
    batteryLevel: 85,
    coordinates: { x: 25, y: 35 },
    alerts: 0,
    revenue: "$8,420",
    lastUpdate: "1 min ago",
  },
  {
    id: "site-002",
    name: "Wind Park Beta",
    location: "Coastal Ridge",
    type: "Wind Turbine",
    capacity: "15.0 MW",
    generation: "13.8 MW",
    efficiency: 92.0,
    status: "operational",
    batteryLevel: 72,
    coordinates: { x: 70, y: 20 },
    alerts: 1,
    revenue: "$12,150",
    lastUpdate: "2 min ago",
  },
  {
    id: "site-003",
    name: "Battery Hub Gamma",
    location: "Industrial Zone",
    type: "Battery Storage",
    capacity: "8.0 MW",
    generation: "6.2 MW",
    efficiency: 77.5,
    status: "maintenance",
    batteryLevel: 45,
    coordinates: { x: 45, y: 60 },
    alerts: 3,
    revenue: "$4,890",
    lastUpdate: "5 min ago",
  },
  {
    id: "site-004",
    name: "Hybrid Station Delta",
    location: "Urban Center",
    type: "Solar + Battery",
    capacity: "9.7 MW",
    generation: "7.5 MW",
    efficiency: 85.2,
    status: "operational",
    batteryLevel: 91,
    coordinates: { x: 60, y: 75 },
    alerts: 0,
    revenue: "$6,730",
    lastUpdate: "1 min ago",
  },
];

const systemOverview = {
  totalCapacity: "45.2 MW",
  currentGeneration: "38.7 MW",
  gridExport: "12.3 MW",
  batteryStorage: 76.2,
  systemEfficiency: 91.8,
  totalRevenue: "$32,190",
};

export default function MapDashboard() {
  const [selectedSite, setSelectedSite] = useState<
    (typeof energySites)[0] | null
  >(null);
  const [overviewExpanded, setOverviewExpanded] = useState(true);
  const [alertsExpanded, setAlertsExpanded] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "#4caf50";
      case "maintenance":
        return "#ff9800";
      case "offline":
        return "#f44336";
      default:
        return "#9e9e9e";
    }
  };

  const getTypeIcon = (type: string) => {
    if (type.includes("Solar")) return <SolarIcon sx={{ color: "#ff9800" }} />;
    if (type.includes("Wind")) return <WindIcon sx={{ color: "#2196f3" }} />;
    if (type.includes("Battery"))
      return <BatteryIcon sx={{ color: "#4caf50" }} />;
    return <ElectricIcon sx={{ color: "#9c27b0" }} />;
  };

  return (
    <Box
      sx={{
        height: "calc(100vh - 64px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Map Container */}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #e8f5e8 0%, #e3f2fd 50%, #f3e5f5 100%)",
          position: "relative",
        }}
      >
        {/* Grid overlay for map effect */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.1,
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Geographic features */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: 120,
            height: 80,
            backgroundColor: "rgba(76, 175, 80, 0.2)",
            borderRadius: "50%",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            right: "15%",
            width: 160,
            height: 60,
            backgroundColor: "rgba(33, 150, 243, 0.2)",
            borderRadius: "50%",
          }}
        />

        {/* Site Markers */}
        {energySites.map((site) => (
          <Box
            key={site.id}
            sx={{
              position: "absolute",
              left: `${site.coordinates.x}%`,
              top: `${site.coordinates.y}%`,
              transform: "translate(-50%, -50%)",
              cursor: "pointer",
              "&:hover": {
                "& .site-marker": {
                  transform: "scale(1.3)",
                },
                "& .site-tooltip": {
                  opacity: 1,
                },
              },
            }}
            onClick={() => setSelectedSite(site)}
          >
            {/* Site Marker */}
            <Box
              className="site-marker"
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: getStatusColor(site.status),
                border: "3px solid white",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                transition: "transform 0.2s ease",
                position: "relative",
              }}
            >
              {site.alerts > 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    top: -2,
                    right: -2,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#f44336",
                    border: "1px solid white",
                  }}
                />
              )}
            </Box>

            {/* Hover Tooltip */}
            <Card
              className="site-tooltip"
              sx={{
                position: "absolute",
                bottom: 25,
                left: "50%",
                transform: "translateX(-50%)",
                opacity: 0,
                transition: "opacity 0.2s ease",
                minWidth: 150,
                pointerEvents: "none",
              }}
            >
              <CardContent sx={{ p: 1, "&:last-child": { pb: 1 } }}>
                <Typography variant="caption" fontWeight="bold">
                  {site.name}
                </Typography>
                <Typography
                  variant="caption"
                  color="success.main"
                  display="block"
                >
                  {site.generation}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* System Overview Widget */}
      <Card
        sx={{
          position: "absolute",
          top: 16,
          left: 16,
          width: 320,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CardContent sx={{ pb: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
            }}
          >
            <Typography variant="h6" component="h2">
              System Overview
            </Typography>
            <IconButton
              size="small"
              onClick={() => setOverviewExpanded(!overviewExpanded)}
            >
              {overviewExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Box>
          <Collapse in={overviewExpanded}>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Total Capacity
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {systemOverview.totalCapacity}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Generation
                </Typography>
                <Typography variant="h6" fontWeight="bold" color="success.main">
                  {systemOverview.currentGeneration}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Grid Export
                </Typography>
                <Typography variant="h6" fontWeight="bold" color="primary.main">
                  {systemOverview.gridExport}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Revenue
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  color="secondary.main"
                >
                  {systemOverview.totalRevenue}
                </Typography>
              </Grid>
            </Grid>
            <Box sx={{ mb: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 0.5,
                }}
              >
                <Typography variant="caption">Battery Storage</Typography>
                <Typography variant="caption">
                  {systemOverview.batteryStorage}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={systemOverview.batteryStorage}
                sx={{ height: 6, borderRadius: 3 }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary">
              Efficiency: {systemOverview.systemEfficiency}%
            </Typography>
          </Collapse>
        </CardContent>
      </Card>

      {/* Alerts Widget */}
      <Card
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          width: 320,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CardContent sx={{ pb: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <WarningIcon sx={{ mr: 1, color: "warning.main" }} />
              <Typography variant="h6" component="h2">
                Alerts (4)
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => setAlertsExpanded(!alertsExpanded)}
            >
              {alertsExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Box>
          <Collapse in={alertsExpanded}>
            <Box sx={{ space: 1 }}>
              {[
                {
                  type: "Maintenance",
                  site: "Battery Hub Gamma",
                  severity: "warning",
                },
                {
                  type: "High Performance",
                  site: "Wind Park Beta",
                  severity: "success",
                },
                {
                  type: "Grid Frequency",
                  site: "Solar Farm Alpha",
                  severity: "info",
                },
              ].map((alert, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    p: 1,
                    mb: 1,
                    backgroundColor: "grey.50",
                    borderRadius: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor:
                        alert.severity === "warning"
                          ? "warning.main"
                          : alert.severity === "success"
                          ? "success.main"
                          : "info.main",
                      mr: 1,
                    }}
                  />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="caption" fontWeight="bold">
                      {alert.type}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                    >
                      {alert.site}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Collapse>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card
        sx={{
          position: "absolute",
          bottom: 16,
          left: 16,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CardContent sx={{ p: 2 }}>
          <Typography
            variant="caption"
            fontWeight="bold"
            sx={{ mb: 1, display: "block" }}
          >
            Site Status
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            {[
              { label: "Operational", color: "#4caf50" },
              { label: "Maintenance", color: "#ff9800" },
              { label: "Offline", color: "#f44336" },
            ].map((item) => (
              <Box
                key={item.label}
                sx={{ display: "flex", alignItems: "center" }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: item.color,
                    mr: 1,
                  }}
                />
                <Typography variant="caption">{item.label}</Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Site Details Dialog */}
      <Dialog
        open={!!selectedSite}
        onClose={() => setSelectedSite(null)}
        maxWidth="sm"
        fullWidth
      >
        {selectedSite && (
          <>
            <DialogTitle>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {getTypeIcon(selectedSite.type)}
                  <Typography variant="h6" sx={{ ml: 1 }}>
                    {selectedSite.name}
                  </Typography>
                </Box>
                <IconButton onClick={() => setSelectedSite(null)}>
                  <CloseIcon />
                </IconButton>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {selectedSite.type} • {selectedSite.location}
              </Typography>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <Chip
                  label={selectedSite.status}
                  color={
                    selectedSite.status === "operational"
                      ? "success"
                      : selectedSite.status === "maintenance"
                      ? "warning"
                      : "error"
                  }
                  size="small"
                />
              </Box>
              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Capacity
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {selectedSite.capacity}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Generation
                  </Typography>
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color="success.main"
                  >
                    {selectedSite.generation}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Efficiency
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {selectedSite.efficiency}%
                  </Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    Revenue
                  </Typography>
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color="secondary.main"
                  >
                    {selectedSite.revenue}
                  </Typography>
                </Grid>
              </Grid>
              <Box sx={{ mb: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Battery Level</Typography>
                  <Typography variant="body2">
                    {selectedSite.batteryLevel}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={selectedSite.batteryLevel}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              {selectedSite.alerts > 0 && (
                <Card
                  sx={{
                    backgroundColor: "warning.light",
                    color: "warning.contrastText",
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <WarningIcon sx={{ mr: 1 }} />
                      <Typography variant="body2" fontWeight="bold">
                        {selectedSite.alerts} Active Alert
                        {selectedSite.alerts > 1 ? "s" : ""}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              )}
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 2, display: "block" }}
              >
                Last updated: {selectedSite.lastUpdate}
              </Typography>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
}
