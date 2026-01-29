import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Container,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  IconButton,
  Chip,
  useTheme,
  Divider,
} from "@mui/material";
import {
  ExitToApp as LogoutIcon,
  Timeline as TimelineIcon,
  TrendingUp as TrendingIcon,
  LocalFireDepartment as CalorieIcon,
  CheckCircle as GoalIcon,
  RestaurantMenu as MenuIcon,
  Dashboard as DashboardIcon,
  CameraAlt as CameraIcon,
  Settings as SettingsIcon,
  SmartToy as AiIcon, // Valid icon for AI/Bot
  Menu as MenuBurgerIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// --- MOCK DATA GENERATORS ---
const generateWeeklyData = () => [
  { day: "Mon", calories: 2100, goal: 2500 },
  { day: "Tue", calories: 2400, goal: 2500 },
  { day: "Wed", calories: 1800, goal: 2500 },
  { day: "Thu", calories: 2600, goal: 2500 },
  { day: "Fri", calories: 2300, goal: 2500 },
  { day: "Sat", calories: 2000, goal: 2500 },
  { day: "Sun", calories: 1900, goal: 2500 },
];

const generateRecentFood = () => [
  { id: 1, name: "Grilled Chicken Salad", calories: 450, time: "12:30 PM", type: "Lunch" },
  { id: 2, name: "Oatmeal & Berries", calories: 320, time: "8:00 AM", type: "Breakfast" },
  { id: 3, name: "Protein Shake", calories: 180, time: "10:00 AM", type: "Snack" },
  { id: 4, name: "Salmon & Veggies", calories: 550, time: "7:00 PM", type: "Dinner" },
  { id: 5, name: "Avocado Toast", calories: 350, time: "9:00 AM", type: "Breakfast" },
];

// --- SUB-COMPONENTS ---

const StatCard = ({ title, value, subtext, icon, color }) => (
  <Paper
    elevation={0}
    sx={{
      p: 3,
      borderRadius: 4,
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      color: "white",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "transform 0.2s, box-shadow 0.2s",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: `0 8px 24px -4px ${color}33`,
        borderColor: `${color}66`
      },
      mb: 3 // Visual separation between stacked cards
    }}
  >
    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.6)", mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="h4" fontWeight="800">
          {value}
        </Typography>
      </Box>
      <Avatar sx={{ bgcolor: `${color}22`, color: color, width: 48, height: 48, borderRadius: 3 }}>
        {icon}
      </Avatar>
    </Box>
    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)", mt: 2, fontWeight: 500 }}>
      {subtext}
    </Typography>
  </Paper>
);

const ViewPlaceholder = ({ title, icon, description }) => (
  <Box
    sx={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      p: 4,
      color: "rgba(255,255,255,0.5)",
      textAlign: "center"
    }}
  >
    <Avatar sx={{ width: 80, height: 80, bgcolor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.2)", mb: 3 }}>
      {icon}
    </Avatar>
    <Typography variant="h4" fontWeight="bold" sx={{ color: "white", mb: 2 }}>
      {title}
    </Typography>
    <Typography variant="body1" maxWidth={400}>
      {description}
    </Typography>
  </Box>
);

// --- MAIN DASHBOARD CONTENT VIEW ---
const DashboardOverview = ({ stats, weeklyData, recentFood }) => {
  return (
    <Box sx={{ animation: "fadeIn 0.5s ease-out", pb: 2 }}>
      {/* GRID CONTAINER FOR 2-COLUMN LAYOUT */}
      <Grid container spacing={4}>

        {/* LEFT COLUMN: GREETING & FOOD LIST */}
        <Grid item xs={12} lg={8} xl={9}>
          <Box mb={4}>
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, color: "white" }}>
              Good Morning, <span style={{ color: "#00e676" }}>User</span>
            </Typography>
            <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.6)" }}>
              Here's your nutritional breakdown for today.
            </Typography>
          </Box>

          {/* RECENT FOOD ENTRIES - TAKES MAIN STAGE */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              minHeight: 500, // Taller to fill space
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" fontWeight="bold" color="white">
                Recent Entries
              </Typography>
              <Chip label="Today" sx={{ bgcolor: "rgba(255, 255, 255, 0.05)", color: "white" }} />
            </Box>

            <List disablePadding>
              {recentFood.map((food, index) => (
                <ListItem
                  key={index}
                  sx={{
                    mb: 1.5,
                    borderRadius: 3,
                    bgcolor: "rgba(255,255,255,0.02)",
                    border: "1px solid transparent",
                    transition: "all 0.2s",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 46 }}>
                    <Avatar sx={{ bgcolor: "rgba(33, 150, 243, 0.1)", color: "#2196f3", width: 36, height: 36, borderRadius: 2 }}>
                      <MenuIcon fontSize="small" />
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2" color="white" fontWeight="600">
                        {food.name}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" color="rgba(255,255,255,0.5)">
                        {food.type} • {food.time}
                      </Typography>
                    }
                  />

                  <Chip
                    label="Logged"
                    size="small"
                    sx={{
                      mr: 2,
                      bgcolor: "rgba(0, 230, 118, 0.1)",
                      color: "#00e676",
                      fontSize: "0.7rem",
                      height: 24,
                      display: { xs: "none", sm: "flex" }
                    }}
                  />

                  <Typography variant="body2" fontWeight="bold" sx={{ color: "#00e676" }}>
                    +{food.calories}
                  </Typography>
                </ListItem>
              ))}
            </List>

            <Button
              variant="outlined"
              fullWidth
              sx={{
                mt: 2,
                borderColor: "rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)",
                borderRadius: 4,
                textTransform: "none",
                "&:hover": { borderColor: "#00e676", color: "#00e676", bgcolor: "rgba(0,230,118,0.05)" },
              }}
            >
              View Full History
            </Button>
          </Paper>
        </Grid>

        {/* RIGHT COLUMN: STATS CARDS (Updated Location) */}
        <Grid item xs={12} lg={4} xl={3}>
          <Box sx={{ height: "100%", display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight="bold" color="white" mb={2}>
              Overview
            </Typography>

            {/* STAT 1: GOAL */}
            <StatCard
              title="Daily Goal"
              value={`${stats.progress.toFixed(0)}%`}
              subtext={`Target: ${stats.dailyGoal} kCal`}
              icon={<GoalIcon />}
              color="#00e676"
            />

            {/* STAT 2: CONSUMED */}
            <StatCard
              title="Consumed"
              value={stats.caloriesConsumed}
              subtext={`${stats.caloriesConsumed} kCal today`}
              icon={<CalorieIcon />}
              color="#ff9100"
            />

            {/* STAT 3: REMAINING */}
            <StatCard
              title="Remaining"
              value={stats.remaining}
              subtext="Calories left"
              icon={<TrendingIcon />}
              color="#2979ff"
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

// --- MAIN LAYOUT COMPONENT ---

function Dashboard() {
  const navigate = useNavigate();
  const theme = useTheme();

  // State for Layout
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true); // For mobile responsive later, defaulted open for desktop

  // State for Dashboard Data
  const [stats, setStats] = useState({
    caloriesConsumed: 0,
    dailyGoal: 2500,
    remaining: 0,
    progress: 0,
  });
  const [weeklyData, setWeeklyData] = useState([]);
  const [recentFood, setRecentFood] = useState([]);

  // Simulate Data Fetching
  useEffect(() => {
    const loadData = () => {
      const currentConsumed = 1500;
      const goal = 2500;
      setStats({
        caloriesConsumed: currentConsumed,
        dailyGoal: goal,
        remaining: goal - currentConsumed,
        progress: (currentConsumed / goal) * 100,
      });
      setWeeklyData(generateWeeklyData());
      setRecentFood(generateRecentFood());
    };
    loadData();
  }, []);

  const handleLogout = () => {
    alert("Logged out successfully");
    navigate("/login");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
    { id: "image-recognizer", label: "Image Recognizer", icon: <CameraIcon /> },
    { id: "weekly", label: "Weekly Progress", icon: <TimelineIcon /> },
    { id: "ai-diet", label: "AI Diet Plan", icon: <AiIcon /> },
    { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview stats={stats} weeklyData={weeklyData} recentFood={recentFood} />;
      case "image-recognizer":
        return <ViewPlaceholder
          title="Image Recognizer"
          icon={<CameraIcon sx={{ fontSize: 60 }} />}
          description="Snap a photo of your meal and let our AI automatically calculate the calories and nutritional info."
        />;
      case "weekly":
        return <ViewPlaceholder
          title="Weekly Detailed Analytics"
          icon={<TimelineIcon sx={{ fontSize: 60 }} />}
          description="Deep dive into your weekly consumption trends, macronutrient balance, and goal completion rates."
        />;
      case "ai-diet":
        return <ViewPlaceholder
          title="AI Diet Recommendation"
          icon={<AiIcon sx={{ fontSize: 60 }} />}
          description="Get personalized meal plans and dietary advice tailored to your goals and preferences by our advanced AI."
        />;
      case "settings":
        return <ViewPlaceholder
          title="Settings"
          icon={<SettingsIcon sx={{ fontSize: 60 }} />}
          description="Manage your account, profile, daily calorie goals, and app preferences here."
        />;
      default:
        return <DashboardOverview stats={stats} weeklyData={weeklyData} recentFood={recentFood} />;
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden", bgcolor: "#050b14", color: "white" }}>

      {/* --- SIDEBAR --- */}
      <Box
        component="nav"
        sx={{
          width: { xs: "70px", md: "280px" }, // Responsive width (condensed on small screens)
          flexShrink: 0,
          borderRight: "1px solid rgba(255,255,255,0.05)",
          bgcolor: "rgba(5, 11, 20, 0.95)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          zIndex: 1200,
          transition: "width 0.3s ease",
        }}
      >
        {/* LOGO */}
        <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Avatar sx={{ bgcolor: "transparent", width: 40, height: 40, border: "2px solid #00e676" }}>
            <MenuIcon sx={{ color: "#00e676" }} />
          </Avatar>
          <Typography
            variant="h5"
            fontWeight="900"
            sx={{
              letterSpacing: 0.5,
              display: { xs: "none", md: "block" }, // Hide on small screens
              background: "linear-gradient(45deg, #ffffff 30%, #00e676 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Nutri<span style={{ color: "#00e676" }}>Go</span>
          </Typography>
        </Box>

        {/* NAVIGATION LIST */}
        <List sx={{ px: 2, flexGrow: 1 }}>
          {navItems.map((item) => (
            <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => setActiveTab(item.id)}
                selected={activeTab === item.id}
                sx={{
                  borderRadius: 3,
                  py: 1.5,
                  minHeight: 56,
                  justifyContent: { xs: 'center', md: 'initial' },
                  "&.Mui-selected": {
                    bgcolor: "rgba(0, 230, 118, 0.15)",
                    "&:hover": { bgcolor: "rgba(0, 230, 118, 0.25)" },
                    "& .MuiListItemIcon-root": { color: "#00e676" },
                    "& .MuiTypography-root": { color: "#ffffff", fontWeight: "bold" },
                  },
                  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.05)" },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "rgba(255,255,255,0.5)",
                    minWidth: { xs: 0, md: 40 },
                    mr: { xs: 0, md: 2 },
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    display: { xs: "none", md: "block" }, // Hide label on small screens
                    "& .MuiTypography-root": { fontWeight: 500, color: "rgba(255,255,255,0.7)" },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* LOGOUT */}
        <Box sx={{ p: 2, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: 3,
              color: "rgba(255,255,255,0.5)",
              justifyContent: { xs: 'center', md: 'initial' },
              "&:hover": { color: "#ff5252", bgcolor: "rgba(255, 82, 82, 0.1)" },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: { xs: 0, md: 40 }, mr: { xs: 0, md: 2 }, justifyContent: 'center' }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Log Out" sx={{ display: { xs: "none", md: "block" } }} />
          </ListItemButton>
        </Box>
      </Box>

      {/* --- MAIN CONTENT AREA --- */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 5 },
          width: { xs: "calc(100% - 70px)", md: "calc(100% - 280px)" }, // Subtract sidebar width
          bgcolor: "#050b14",
          background: "radial-gradient(circle at top right, #0f3d2e 0%, #050b14 60%)",
          overflowY: "auto",
          height: "100%",
        }}
      >
        {/* Render the Active View */}
        <Container maxWidth={false} disableGutters>
          {renderContent()}
        </Container>
      </Box>
    </Box>
  );
}

export default Dashboard;
