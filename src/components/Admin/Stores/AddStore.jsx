import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Autocomplete,
} from "@mui/material";
import AdminLayout from "../Layout/Layout";
import axiosClient from "../../../axios-client";
import { useAuth } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Loader from "../../Loader/Loader";
import LocationPicker from "../../LocationPicker/LocationPicker";
import { ROUTES } from "../../../routes";
import { useSnackbar } from "../../../contexts/SnackBarContext";
import { CITIES } from "../../../Utils/cities";

const S = {
  page: { padding: "24px", background: "#f5f4f0", minHeight: "100vh" },
  header: { marginBottom: "24px" },
  title: { fontSize: "20px", fontWeight: 600, color: "#1a1a2e", margin: 0 },
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "24px",
    maxWidth: "620px",
  },
  input: {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      background: "#fff",
      "& fieldset": { borderColor: "#e0dfd8" },
      "&:hover fieldset": { borderColor: "#1a1a2e" },
      "&.Mui-focused fieldset": { borderColor: "#1a1a2e" },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: "#1a1a2e" },
  },
  locationLabel: {
    fontSize: "12px",
    color: "#888",
    fontWeight: 500,
    marginBottom: "8px",
    display: "block",
  },
  uploadBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    border: "1px solid #1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500,
    textTransform: "none",
  },
  fileName: { fontSize: "12px", color: "#888", marginTop: "6px" },
  saveBtn: {
    marginTop: "24px",
    padding: "10px 26px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500,
    textTransform: "none",
    boxShadow: "none",
    "&:hover": { background: "#111120", boxShadow: "none" },
    "&.Mui-disabled": { background: "#c9c8c2", color: "#fff" },
  },
};
const STORE_TYPES = [
  { value: "physical_location", label: "Physical Store" },
  { value: "mobile_operator", label: "Mobile Operator" },
];
function AddStore() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    address: "",
    city: "",
    about: "",
    type: "",
    store_type: "physical_location",
    lat: "",
    lng: "",
    whatsapp: "",
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleThumbnailChange = (e) => {
    if (e.target.files.length > 0) {
      setThumbnail(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("address", form.address);
    formData.append("city", form.city);
    formData.append("about", form.about);
    formData.append("user_id", user.id);
    formData.append("lat", form.lat);
    formData.append("lng", form.lng);
    formData.append("type", form.type);
    formData.append("store_type", form.store_type);
    formData.append("whatsapp", form.whatsapp);
    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    try {
      const { data } = await axiosClient.post("/addStores", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate(ROUTES.adminStores, {
        state: { success: data.message || "Store created successfully." },
      });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to create store.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (success) {
      showSnackbar(success, "success");
    }
  }, [success]);
  useEffect(() => {
    if (error) {
      showSnackbar(error, "error");
    }
  }, [error]);

  return (
    <AdminLayout>
      {loading && <Loader />}
      <div style={S.page}>
        <div style={S.header}>
          <h5 style={S.title}>Add Store</h5>
        </div>

        <div style={S.card}>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
              sx={S.input}
            />
            {/* <TextField
              fullWidth
              select
              label="Type"
              name="type"
              value={form.type}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
              sx={S.input}
            >
              <MenuItem value="">Select a type</MenuItem>
              <MenuItem value="Hair Saloon">Hair Saloon</MenuItem>
              <MenuItem value="Massage">Massage</MenuItem>
              <MenuItem value="Face Facial">Face Facial</MenuItem>
              <MenuItem value="Barber">Barber</MenuItem>
              <MenuItem value="Beauty Saloon">Beauty Saloon</MenuItem>
            </TextField> */}
            <TextField
              fullWidth
              label="About"
              name="about"
              value={form.about}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
              disabled={loading}
              sx={S.input}
            />
            <TextField
              fullWidth
              select
              label="Store Type"
              name="store_type"
              value={form.store_type}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
              sx={S.input}
            >
              {STORE_TYPES.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="Whatsapp (Optional)"
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              helperText="Include country code. Example: +923001234567"
              margin="normal"
              disabled={loading}
              sx={S.input}
            />
            <Autocomplete
              fullWidth
              options={CITIES}
              value={form.city || null}
              onChange={(event, newValue) => {
                setForm((prev) => ({
                  ...prev,
                  city: newValue || "",
                }));
              }}
              disabled={loading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="City"
                  name="city"
                  margin="normal"
                  required
                  placeholder="Search city..."
                  sx={S.input}
                />
              )}
            />
            {form.store_type === "physical_location" && (
              <Box sx={{ mt: 2, mb: 1 }}>
                <span style={S.locationLabel}>Location</span>
                {typeof window !== "undefined" ? (
                  <LocationPicker
                    initialPosition={{
                      lat: form.lat || 24.8607,
                      lng: form.lng || 67.0011,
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
            )}

            <Box sx={{ mt: 2, width: "100%" }}>
              <Button variant="outlined" component="label" sx={S.uploadBtn}>
                Upload Thumbnail
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleThumbnailChange}
                />
              </Button>
            </Box>
            {thumbnail && (
              <Typography sx={S.fileName}>
                Selected: {thumbnail.name}
              </Typography>
            )}

            <Box>
              <Button
                variant="contained"
                type="submit"
                sx={S.saveBtn}
                disabled={loading}
              >
                Save Store
              </Button>
            </Box>
          </Box>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AddStore;
