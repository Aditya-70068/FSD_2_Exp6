import { useState } from "react";
import {
  TextField,
  Checkbox,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Container,
  Box
} from "@mui/material";

export default function FormExample() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || password === "") {
      setError("All fields are required");
      return;
    }

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!agree) {
      setError("You must accept the terms");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 5,
          p: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: "#f5f5f5",
          color: "#333"
        }}
      >
        <h3 style={{ color: "#333" }}>Registration Form</h3>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#ffffff",
                color: "#333",
                "& fieldset": {
                  borderColor: "#ccc"
                },
                "&:hover fieldset": {
                  borderColor: "#999"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2"
                }
              },
              "& .MuiInputBase-input": {
                color: "#333"
              },
              "& .MuiFormLabel-root": {
                color: "#666"
              }
            }}
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#ffffff",
                color: "#333",
                "& fieldset": {
                  borderColor: "#ccc"
                },
                "&:hover fieldset": {
                  borderColor: "#999"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2"
                }
              },
              "& .MuiInputBase-input": {
                color: "#333"
              },
              "& .MuiFormLabel-root": {
                color: "#666"
              }
            }}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#ffffff",
                color: "#333",
                "& fieldset": {
                  borderColor: "#ccc"
                },
                "&:hover fieldset": {
                  borderColor: "#999"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2"
                }
              },
              "& .MuiInputBase-input": {
                color: "#333"
              },
              "& .MuiFormLabel-root": {
                color: "#666"
              }
            }}
          />

          <RadioGroup
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            sx={{ mt: 2, color: "#333" }}
          >
            <FormControlLabel 
              value="male" 
              control={<Radio sx={{ color: "#666" }} />} 
              label="Male"
              sx={{ color: "#333" }}
            />
            <FormControlLabel 
              value="female" 
              control={<Radio sx={{ color: "#666" }} />} 
              label="Female"
              sx={{ color: "#333" }}
            />
          </RadioGroup>

          <FormControlLabel
            control={
              <Checkbox
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                sx={{ color: "#666" }}
              />
            }
            label="I agree to terms and conditions"
            sx={{ color: "#333", mt: 2 }}
          />

          {error && <p style={{ color: "#d32f2f" }}>{error}</p>}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ 
              mt: 2,
              backgroundColor: "#1976d2",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#1565c0"
              }
            }}
          >
            Submit
          </Button>
        </form>
      </Box>
    </Container>
  );
}
