import { Box, Button, CircularProgress, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import RoomIcon from "@mui/icons-material/Room";
import DirectionsCarFilledIcon from "@mui/icons-material/DirectionsCarFilled";
import VideocamIcon from "@mui/icons-material/Videocam";
import { useSnackbar } from "../../contexts/SnackBarContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationPicker from "../../components/LocationPicker/LocationPicker";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes";
import axiosClient from "../../axios-client";
import DoneIcon from "@mui/icons-material/Done";
import "./setup-store.scss";

const primaryButtonSx = {
  background: "var(--bt-plum)",
  borderRadius: "12px",
  padding: "12px 26px",
  fontWeight: 600,
  textTransform: "none",
  fontSize: "15px",
  boxShadow: "none",
  "&:hover": { background: "#3c2337", boxShadow: "none" },
  "&.Mui-disabled": {
    background: "var(--bt-plum-soft)",
    color: "var(--bt-ink-soft)",
  },
};

function SetupStore() {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.state?.userId;
  useEffect(() => {
    if (!userId) {
    //   navigate(ROUTES.loginSignup);
    }
  }, [userId, navigate]);
  const { showSnackbar } = useSnackbar();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    account_type: "",
    team_size: "",
    store_type: "",
    address: "",
    lat: "",
    lng: "",
    user_id: userId,
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const validateStep = () => {
    switch (step) {
      case 1:
        return form.title.trim() !== "";
      case 2:
        return form.account_type.trim() !== "";
      case 3:
        return form.team_size.trim() !== "";
      case 4:
        return form.store_type.trim() !== "";
      case 5:
        return form.address.trim() !== "";
      default:
        return true;
    }
  };
  useEffect(() => {
    if (error) {
      showSnackbar(error, "error");
    }
  }, [error]);
  const handleContinue = () => {
    setError("");
    if ((step === 4 && form.store_type !== "physical_location") || step === 5) {
      handleFormSubmit();
    } else {
      if (!validateStep()) {
        setError("Please fill in all required fields before continuing.");
        return;
      }

      setError("");

      if (step === 2 && form.account_type === "independent") {
        setStep(4);
        return;
      }

      setStep(step + 1);
    }
  };
  const handleFormSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        address: form.address,
        lat: form.lat,
        lng: form.lng,
        user_id: form.user_id,
        account_type: form.account_type,
        store_type: form.store_type,
        team_size: form.team_size,
      };
      const { data } = await axiosClient.post("/addStores", payload);
      if (data.success) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("error adding store: ", error);
    } finally {
      setLoading(false);
    }
  };

  const baseSequence =
    form.account_type === "independent" ? [1, 2, 4] : [1, 2, 3, 4];
  const stepSequence =
    form.store_type === "physical_location" || form.store_type === ""
      ? [...baseSequence, 5]
      : baseSequence;
  const currentPosition = stepSequence.indexOf(step) + 1;
  const totalSteps = stepSequence.length;
  const isLastStep = currentPosition === totalSteps;

  return (
    <Box className="bt-setup">
      {showPopup && (
        <Box className="bt-setup-success">
          <Box className="bt-setup-success__card">
            <Box className="bt-setup-success__icon">
              <DoneIcon />
            </Box>
            <Typography variant="h2" className="bt-setup-success__title">
              Your business is set up
            </Typography>
            <Typography variant="body1" className="bt-setup-success__subtitle">
              You're ready to start taking bookings.
            </Typography>
            <Link to={ROUTES.adminDashboard}>
              <Button variant="contained" sx={primaryButtonSx}>
                Done
              </Button>
            </Link>
          </Box>
        </Box>
      )}
      <Box className="bt-setup__shell">
        <Box className="bt-setup__topbar">
          <button
            className="bt-setup__back"
            onClick={() =>
              setStep(
                step > 1
                  ? form.account_type === "independent" && step === 4
                    ? step - 2
                    : step - 1
                  : step,
              )
            }
            aria-label="Go back"
          >
            <ArrowBackIcon fontSize="small" />
          </button>
          <Button
            variant="contained"
            onClick={handleContinue}
            disabled={loading}
            sx={primaryButtonSx}
          >
            {isLastStep ? "Finish" : "Continue"}
            {loading && (
              <CircularProgress
                size="18px"
                sx={{ ml: 1.2, color: "inherit" }}
              />
            )}
          </Button>
        </Box>

        <Box className="bt-setup__progress">
          <Box className="bt-setup__progress-track">
            <Box
              className="bt-setup__progress-fill"
              style={{ width: `${(currentPosition / totalSteps) * 100}%` }}
            />
          </Box>
          <span className="bt-setup__progress-label">
            Step {currentPosition} of {totalSteps}
          </span>
        </Box>

        <Box className="bt-setup__content">
          {step === 1 ? (
            <Box className="bt-setup-panel">
              <span className="bt-setup-panel__eyebrow">Account Setup</span>
              <h1 className="bt-setup-panel__title">
                What's your <span>business name?</span>
              </h1>
              <p className="bt-setup-panel__subtitle">
                This is the brand name your clients will see
              </p>
              <Box className="bt-setup-field">
                <label htmlFor="business_name">Business Name</label>
                <input
                  type="text"
                  id="business_name"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Willow & Rose Studio"
                />
              </Box>
            </Box>
          ) : step === 2 ? (
            <Box className="bt-setup-panel">
              <span className="bt-setup-panel__eyebrow">Account Setup</span>
              <h1 className="bt-setup-panel__title">
                Select <span>account type</span>
              </h1>
              <p className="bt-setup-panel__subtitle">
                This will help us set up your account correctly
              </p>
              <Box className="bt-setup-options">
                <Box
                  className={`bt-setup-option ${form.account_type === "independent" ? "active" : ""}`}
                >
                  <label htmlFor="account_type1">
                    <span className="bt-setup-option__icon">
                      <PersonIcon />
                    </span>
                    <span className="bt-setup-option__label">
                      I'm an independent
                    </span>
                  </label>
                  <input
                    type="radio"
                    id="account_type1"
                    name="account_type"
                    value="independent"
                    checked={form.account_type === "independent"}
                    onChange={handleChange}
                  />
                </Box>
                <Box
                  className={`bt-setup-option ${form.account_type === "team" ? "active" : ""}`}
                >
                  <label htmlFor="account_type2">
                    <span className="bt-setup-option__icon">
                      <GroupIcon />
                    </span>
                    <span className="bt-setup-option__label">I have team</span>
                  </label>
                  <input
                    type="radio"
                    id="account_type2"
                    name="account_type"
                    value="team"
                    checked={form.account_type === "team"}
                    onChange={handleChange}
                  />
                </Box>
              </Box>
            </Box>
          ) : step === 3 && form.account_type === "team" ? (
            <Box className="bt-setup-panel">
              <span className="bt-setup-panel__eyebrow">Account Setup</span>
              <h1 className="bt-setup-panel__title">
                What's your <span>team size</span>
              </h1>
              <Box className="bt-setup-options bt-setup-options--compact">
                <Box
                  className={`bt-setup-option bt-setup-option--pill ${form.team_size === "2-5 people" ? "active" : ""}`}
                >
                  <label htmlFor="team_size1">
                    <span className="bt-setup-option__label">2-5 people</span>
                  </label>
                  <input
                    type="radio"
                    id="team_size1"
                    name="team_size"
                    value="2-5 people"
                    checked={form.team_size === "2-5 people"}
                    onChange={handleChange}
                  />
                </Box>
                <Box
                  className={`bt-setup-option bt-setup-option--pill ${form.team_size === "6-10 people" ? "active" : ""}`}
                >
                  <label htmlFor="team_size2">
                    <span className="bt-setup-option__label">6-10 people</span>
                  </label>
                  <input
                    type="radio"
                    id="team_size2"
                    name="team_size"
                    value="6-10 people"
                    checked={form.team_size === "6-10 people"}
                    onChange={handleChange}
                  />
                </Box>
                <Box
                  className={`bt-setup-option bt-setup-option--pill ${form.team_size === "11+ people" ? "active" : ""}`}
                >
                  <label htmlFor="team_size3">
                    <span className="bt-setup-option__label">11+ people</span>
                  </label>
                  <input
                    type="radio"
                    id="team_size3"
                    name="team_size"
                    value="11+ people"
                    checked={form.team_size === "11+ people"}
                    onChange={handleChange}
                  />
                </Box>
              </Box>
            </Box>
          ) : step === 4 ? (
            <Box className="bt-setup-panel">
              <span className="bt-setup-panel__eyebrow">Account Setup</span>
              <h1 className="bt-setup-panel__title">
                Where do you <span>provide your services?</span>
              </h1>
              <Box className="bt-setup-options">
                <Box
                  className={`bt-setup-option ${form.store_type === "physical_location" ? "active" : ""}`}
                >
                  <label htmlFor="store_type1">
                    <span className="bt-setup-option__icon">
                      <RoomIcon />
                    </span>
                    <span className="bt-setup-option__label">
                      Clients come to me at a physical location
                    </span>
                  </label>
                  <input
                    type="radio"
                    id="store_type1"
                    name="store_type"
                    value="physical_location"
                    checked={form.store_type === "physical_location"}
                    onChange={handleChange}
                  />
                </Box>
                <Box
                  className={`bt-setup-option ${form.store_type === "mobile_operator" ? "active" : ""}`}
                >
                  <label htmlFor="store_type2">
                    <span className="bt-setup-option__icon">
                      <DirectionsCarFilledIcon />
                    </span>
                    <span className="bt-setup-option__label">
                      I visit my client as a mobile operator
                    </span>
                  </label>
                  <input
                    type="radio"
                    id="store_type2"
                    name="store_type"
                    value="mobile_operator"
                    checked={form.store_type === "mobile_operator"}
                    onChange={handleChange}
                  />
                </Box>
                {/* <Box className={`bt-setup-option ${form.store_type === 'online_service' ? 'active' : ''}`}>
                                    <label htmlFor="store_type3">
                                        <span className="bt-setup-option__icon">
                                            <VideocamIcon />
                                        </span>
                                        <span className="bt-setup-option__label">I provide virtual services online</span>
                                    </label>
                                    <input
                                        type="radio"
                                        id="store_type3"
                                        name="store_type"
                                        value="online_service"
                                        checked={form.store_type === 'online_service'}
                                        onChange={handleChange}
                                    />
                                </Box> */}
              </Box>
            </Box>
          ) : step === 5 ? (
            <Box className="bt-setup-panel bt-setup-panel--wide">
              <span className="bt-setup-panel__eyebrow">Account Setup</span>
              <h1 className="bt-setup-panel__title">
                Set your venue's <span>physical location</span>
              </h1>
              <p className="bt-setup-panel__subtitle">
                Add your primary business location so your clients can easily
                find you
              </p>
              <Box className="bt-setup-map">
                {typeof window !== "undefined" ? (
                  <LocationPicker
                    initialPosition={{
                      lat: form.lat ?? 48.8584,
                      lng: form.lng ?? 2.2945,
                    }}
                    onChange={(pos) => {
                      setForm((prev) => ({
                        ...prev,
                        lat: pos.lat,
                        lng: pos.lng,
                        address: pos.address,
                      }));
                    }}
                  />
                ) : (
                  <div>Loading...</div>
                )}
              </Box>
            </Box>
          ) : (
            ""
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default SetupStore;
