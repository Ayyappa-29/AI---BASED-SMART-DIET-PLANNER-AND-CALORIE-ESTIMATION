import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  TextField,
  Typography,
  Button,
  Grid,
  Paper,
  Stack,
} from "@mui/material";

function Register() {
  const [formData, setFormData] = useState({});
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const text = await response.text();

      if (text === "OTP sent to email") {
        alert("OTP sent to your email");
        setShowOtp(true);
      } else {
        alert(text);
      }
    } catch (error) {
      alert("Backend not reachable");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp,
          }),
        }
      );

      const text = await response.text();

      if (text === "Registration successful") {
        alert("Registration successful");
        navigate("/login"); 
      } else {
        alert(text);
      }
    } catch (error) {
      alert("OTP verification failed");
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
              }}
            >
              ← Back to Home
            </Typography>

            <Typography variant="h4" fontWeight="800" gutterBottom>
              Create Account
            </Typography>

            <Typography sx={{ color: "rgba(255,255,255,0.6)" }}>
              Start your fitness journey today
            </Typography>
          </Box>

          {/* REGISTER FORM */}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              onChange={handleChange}
              sx={textFieldSx}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              onChange={handleChange}
              sx={textFieldSx}
            />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                name="password"
                onChange={handleChange}
                sx={textFieldSx}
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                onChange={handleChange}
                sx={textFieldSx}
              />
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={4}>
                <TextField
                  label="Age"
                  name="age"
                  type="number"
                  onChange={handleChange}
                  sx={textFieldSx}
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Height (cm)"
                  name="height"
                  type="number"
                  onChange={handleChange}
                  sx={textFieldSx}
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  onChange={handleChange}
                  sx={textFieldSx}
                  fullWidth
                />
              </Grid>
            </Grid>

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
                background:
                  "linear-gradient(135deg, #00e676 0%, #00bcd4 100%)",
                color: "#000",
                textTransform: "none",
              }}
            >
              Sign Up
            </Button>
          </Box>

          {/* OTP SECTION (FIXED POSITION) */}
          {showOtp && (
            <Paper
              elevation={10}
              sx={{
                mt: 3,
                p: 3,
                borderRadius: 3,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                textAlign: "center",
              }}
            >
              <Typography variant="h6" mb={2}>
                Enter OTP
              </Typography>

              <TextField
                fullWidth
                label="OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                sx={textFieldSx}
              />

              <Button
                fullWidth
                sx={{
                  mt: 2,
                  py: 1.2,
                  borderRadius: "25px",
                  fontWeight: "bold",
                  background:
                    "linear-gradient(135deg, #00e676, #00bcd4)",
                  color: "#000",
                }}
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </Button>
            </Paper>
          )}
        </Paper>
      </Container>
    </Box>
  );
}

export default Register;
