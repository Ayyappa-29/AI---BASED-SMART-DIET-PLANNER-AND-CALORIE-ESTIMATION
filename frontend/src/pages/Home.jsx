import { Box, Button, Container, Typography, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PsychologyIcon from "@mui/icons-material/Psychology";

function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background:
          "radial-gradient(circle at top, #0a3d2e 0%, #041920 50%, #020a12 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
        overflowX: "hidden", // Prevent horizontal scroll
      }}
    >
      {/* Decorative Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "-100px",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(0,230,118,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "-100px",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, rgba(33,150,243,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* HERO SECTION */}
      <Container
        maxWidth="lg"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
          px: { xs: 2, sm: 3, md: 30},
          py: { xs: 6, md: 8 },
        }}
      >
        {/* Main Heading */}
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            fontSize: { xs: "2.25rem", sm: "3.5rem", md: "4.5rem" },
            background: "linear-gradient(135deg, #00e676 0%, #00bcd4 50%, #2196f3 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 3,
            textAlign: "center",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            maxWidth: "100%",
          }}
        >
          Achieve Your Dream Body
          <br />
          With AI Precision
        </Typography>

        {/* Subheading */}
        <Typography
          variant="h5"
          sx={{
            color: "rgba(255,255,255,0.75)",
            mb: 6,
            textAlign: "center",
            maxWidth: "700px",
            fontSize: { xs: "1rem", sm: "1.25rem" },
            lineHeight: 1.6,
            px: { xs: 1, sm: 2 },
          }}
        >
          Your personal AI Diet Advisor and Calorie Counter.
          <br />
          Track meals, get instant feedback, and reach your fitness goals faster.
        </Typography>

        {/* CTA Buttons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          sx={{ 
            mb: 8, 
            width: { xs: "100%", sm: "auto" },
            maxWidth: { xs: "400px", sm: "none" },
          }}
        >
          <Button
            component={Link}
            to="/register"
            size="large"
            sx={{
              px: { xs: 4, sm: 6 },
              py: 1.75,
              borderRadius: "50px",
              fontSize: "1.1rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #00e676 0%, #00bcd4 100%)",
              color: "#000",
              textTransform: "none",
              boxShadow: "0 8px 24px rgba(0,230,118,0.3)",
              transition: "all 0.3s ease",
              "&:hover": {
                background: "linear-gradient(135deg, #00ff7f 0%, #00d4e6 100%)",
                transform: "translateY(-2px)",
                boxShadow: "0 12px 32px rgba(0,230,118,0.4)",
              },
            }}
          >
            Start Your Journey
          </Button>

          <Button
            component={Link}
            to="/login"
            size="large"
            sx={{
              px: { xs: 4, sm: 6 },
              py: 1.75,
              borderRadius: "50px",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "white",
              textTransform: "none",
              border: "2px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,0.05)",
              transition: "all 0.3s ease",
              "&:hover": {
                border: "2px solid rgba(255,255,255,0.4)",
                background: "rgba(255,255,255,0.1)",
                transform: "translateY(-2px)",
              },
            }}
          >
            Login
          </Button>
        </Stack>

        {/* Feature Cards */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            mt: 4,
            width: "100%",
            maxWidth: "1000px",
          }}
        >
          {[
            {
              icon: <PsychologyIcon sx={{ fontSize: 40 }} />,
              title: "AI-Powered Analysis",
              description: "Smart recommendations tailored to your body",
            },
            {
              icon: <RestaurantIcon sx={{ fontSize: 40 }} />,
              title: "Meal Tracking",
              description: "Effortlessly log and track your daily nutrition",
            },
            {
              icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
              title: "Progress Insights",
              description: "Visualize your journey with detailed analytics",
            },
          ].map((feature, index) => (
            <Box
              key={index}
              sx={{
                flex: 1,
                p: { xs: 3, md: 4 },
                borderRadius: "20px",
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                textAlign: "center",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(0,230,118,0.3)",
                  transform: "translateY(-4px)",
                },
              }}
            >
              <Box
                sx={{
                  color: "#00e676",
                  mb: 2,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {feature.icon}
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: "white",
                  fontSize: { xs: "1.1rem", md: "1.25rem" },
                }}
              >
                {feature.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.6,
                  fontSize: { xs: "0.875rem", md: "0.95rem" },
                }}
              >
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

export default Home;