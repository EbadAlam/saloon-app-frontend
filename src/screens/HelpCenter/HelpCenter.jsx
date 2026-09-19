import React, { useEffect, useState } from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import axiosClient from "../../axios-client";
import { useSnackbar } from "../../contexts/SnackBarContext";
import Loader from "../../components/Loader/Loader";
import { useAuth } from "../../contexts/AuthContext";
import LoginModal from "../../components/LoginModal/LoginModal";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    background: "#fff",
    fontFamily: "'Fredoka', sans-serif",
    "& fieldset": { borderColor: "var(--soft-pink)" },
    "&:hover fieldset": { borderColor: "var(--primary-color)" },
    "&.Mui-focused fieldset": { borderColor: "var(--primary-color)" },
  },
  "& .MuiInputLabel-root": { fontFamily: "'Fredoka', sans-serif" },
  "& .MuiInputLabel-root.Mui-focused": { color: "var(--primary-color)" },
};

const uploadButtonSx = {
  borderRadius: "10px",
  borderColor: "var(--soft-pink)",
  color: "var(--dark-text)",
  fontFamily: "'Fredoka', sans-serif",
  textTransform: "none",
  fontWeight: 500,
  "&:hover": {
    borderColor: "var(--primary-color)",
    background: "rgba(212, 163, 115, 0.08)",
  },
};

const submitButtonSx = {
  borderRadius: "12px",
  padding: "12px",
  fontFamily: "'Fredoka', sans-serif",
  fontWeight: 600,
  fontSize: "16px",
  textTransform: "none",
  boxShadow: "none",
  background: "linear-gradient(150deg, var(--primary-color), var(--secondary-color))",
  "&:hover": {
    background: "linear-gradient(250deg, var(--primary-color), var(--secondary-color))",
    boxShadow: "none",
  },
  "&.Mui-disabled": {
    background: "var(--soft-pink)",
    color: "#fff",
    opacity: 0.7,
  },
};

function HelpCenter() {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const { showSnackbar } = useSnackbar();
  const [loginLoading, setLoginLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const [showLoginForm, setShowLoginForm] = useState(false);
  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };
  const [loginMessage, setLoginMessage] = useState("");

  const [email, setEmail] = useState("random@gmail.com");
  const [password, setPassword] = useState("random123");
  const handleLoginSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setLoginLoading(true);
    try {
      const payload = {
        email: email,
        password: password,
      };
      const { data } = await axiosClient.post("/login", payload);
      if (data.success) {
        login(data.user, data.token);
        setShowLoginForm(false);
      } else {
        setLoginMessage(data.message);
      }
    } catch (err) {
      console.error("Error login ", err);
    } finally {
      setLoginLoading(false);
    }
  };
  useEffect(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, "error");
    }
  }, [alertMessage]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setShowLoginForm(true);
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("topic", topic);
      formData.append("user_id", user.id);
      formData.append("description", description);
      for (let i = 0; i < files.length; i++) {
        formData.append("attachments[]", files[i]);
      }
      const { data } = await axiosClient.post("/submitInquery", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (data.success) {
        showSnackbar(data.message, "success");
        setTopic("");
        setDescription("");
        setFiles([]);
      }
      console.log("Response:", data);
    } catch (err) {
      console.error("Error:", err);
      showSnackbar("An error occured, please try again later.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="help_center" sx={{ background: "var(--background-color)", minHeight: "100vh" }}>
      {loading && <Loader />}
      <Box>
        <LoginModal
          open={showLoginForm}
          onClose={() => setShowLoginForm(false)}
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          onSubmit={handleLoginSubmit}
          loading={loginLoading}
          loginMessage={loginMessage}
          message="Login or sign up to submit your inquiry"
        />
      </Box>
      <Box className="container">
        <Box className="bread_crumbs" sx={{ mb: 2 }}>
          <Breadcrumbs separator="›" aria-label="breadcrumb">
            <Typography
              key="1"
              sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: "14px", color: "var(--muted-text)" }}
            >
              Help Center
            </Typography>
            <Typography
              key="2"
              sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: "14px", color: "var(--muted-text)" }}
            >
              Contact Us
            </Typography>
            <Typography
              key="3"
              sx={{ fontFamily: "'Fredoka', sans-serif", fontSize: "14px", color: "var(--dark-text)", fontWeight: 600 }}
            >
              Email Us
            </Typography>
          </Breadcrumbs>
        </Box>

        <Typography
          variant="h2"
          sx={{
            mb: 3,
            fontFamily: "'Playfair Display', serif",
            color: "var(--dark-text)",
            fontSize: { xs: "32px", md: "42px" },
          }}
        >
          Email Us
        </Typography>

        <Box
          className="email_form"
          sx={{
            maxWidth: "600px",
            background: "#fff",
            borderRadius: "20px",
            border: "1px solid var(--soft-pink)",
            boxShadow: "2px 2px 10px #EDEDED",
            padding: { xs: "20px", md: "32px" },
          }}
        >
          <form onSubmit={handleSubmit}>
            <FormControl fullWidth sx={{ ...fieldSx, mb: 2 }}>
              <InputLabel id="help-topic-label">Select a Help Topic</InputLabel>
              <Select
                labelId="help-topic-label"
                value={topic}
                label="Select a Help Topic"
                onChange={(e) => setTopic(e.target.value)}
                sx={{
                  borderRadius: "10px",
                  fontFamily: "'Fredoka', sans-serif",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--soft-pink)" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--primary-color)" },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "var(--primary-color)" },
                }}
              >
                <MenuItem value="account">Account Issues</MenuItem>
                <MenuItem value="booking">Booking Help</MenuItem>
                <MenuItem value="payment">Payment Problems</MenuItem>
                <MenuItem value="technical">Technical Support</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Describe your issue"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ ...fieldSx, mb: 2 }}
            />

            <Button variant="outlined" component="label" sx={{ ...uploadButtonSx, mb: 2 }}>
              Attach Files
              <input type="file" multiple hidden onChange={handleFileChange} />
            </Button>

            {files.length > 0 && (
              <Typography
                variant="body2"
                sx={{ mb: 2, fontFamily: "'Fredoka', sans-serif", color: "var(--muted-text)" }}
              >
                {files.length} file(s) selected
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={submitButtonSx}
              disabled={!topic || !description}
            >
              Submit
            </Button>
          </form>
        </Box>
      </Box>
    </Box>
  );
}

export default HelpCenter;