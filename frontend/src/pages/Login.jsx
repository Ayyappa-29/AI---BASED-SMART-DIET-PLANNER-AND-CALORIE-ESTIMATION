import { useState } from "react";
import { Link } from "react-router-dom";
import {useNavigate} from "react-router-dom";
import {
  Box,
  Container,
  TextField,
  Typography,
  Button,
  Paper,
} from "@mui/material";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:8081/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      }
    );

    const text = await response.text();

    if (text === "Login successful") {
      alert("Login successful");
      navigate("/dashboard");   // ✅ redirect
    } else {
      alert(text);              // ❌ invalid credentials
    }

  } catch (error) {
  console.error(error);
  alert("Server error. Check backend console.");
}

};

  const textFieldSx = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "rgba(255, 255, 255, 0.3)",
      },
      "&:hover fieldset": {
        borderColor: "rgba(255, 255, 255, 0.5)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#00e676",
      },
      color: "white",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
    },
    "& .MuiInputLabel-root": {
      color: "rgba(255, 255, 255, 0.7)",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#00e676",
    },
    marginBottom: 2,
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        background:
          "radial-gradient(circle at top, #0f3d2e 0%, #050b14 45%, #050b14 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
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
          bottom: "-100px",
          right: "-100px",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, rgba(33,150,243,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "white",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
                color: "#00e676",
                fontSize: "0.9rem",
                fontWeight: 600,
                display: "block",
                mb: 2,
                "&:hover": { textDecoration: "underline" }
              }}
            >
              &larr; Back to Home
            </Typography>
            <Typography variant="h4" fontWeight="800" gutterBottom>
              Welcome Back
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.6)" }}>
              Login to access your dashboard
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              onChange={handleChange}
              sx={textFieldSx}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              name="password"
              onChange={handleChange}
              sx={textFieldSx}
            />

            <Button
              fullWidth
              size="large"
              type="submit"
              sx={{
                mt: 4,
                py: 1.5,
                borderRadius: "30px",
                fontWeight: "bold",
                fontSize: "1.1rem",
                background: "linear-gradient(135deg, #00e676 0%, #00bcd4 100%)",
                color: "#000",
                textTransform: "none",
                boxShadow: "0 4px 14px 0 rgba(0, 230, 118, 0.39)",
                transition: "transform 0.2s",
                "&:hover": {
                  transform: "scale(1.02)",
                  boxShadow: "0 6px 20px 0 rgba(0, 230, 118, 0.5)",
                }
              }}
            >
              Login
            </Button>

            <Box sx={{ mt: 3, textAlign: "center" }}>
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem" }}>
                Don't have an account?{" "}
                <Typography
                  component={Link}
                  to="/register"
                  sx={{
                    color: "#00e676",
                    fontWeight: 600,
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  Sign up here
                </Typography>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default Login;
