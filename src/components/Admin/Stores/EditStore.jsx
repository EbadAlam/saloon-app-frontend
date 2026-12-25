import React, { useEffect, useState } from "react";
import AdminLayout from "../Layout/Layout";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../Loader/Loader";
import axiosClient from "../../../axios-client";
import {
  Box,
  TextField,
  Button,
  Typography,
  Autocomplete,
} from "@mui/material";
import { ROUTES } from "../../../routes";
import LocationPicker from "../../LocationPicker/LocationPicker";
import { useSnackbar } from "../../../contexts/SnackBarContext";
import { CITIES } from "../../../Utils/cities";

const textFieldSx = {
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
  "& .MuiFormHelperText-root": {
    fontFamily: "'Fredoka', sans-serif",
    color: "var(--muted-text)",
  },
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
  padding: "12px 30px",
  fontFamily: "'Fredoka', sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  textTransform: "none",
  boxShadow: "none",
  background:
    "linear-gradient(150deg, var(--primary-color), var(--secondary-color))",
  "&:hover": {
    background:
      "linear-gradient(250deg, var(--primary-color), var(--secondary-color))",
    boxShadow: "none",
  },
};

function EditStore() {
  const navigate = useNavigate();
  const { storeId } = useParams();
  const [loading, setLoading] = useState(true);
  const [errorMessages, setErrorMessages] = useState([]);
  const { showSnackbar } = useSnackbar();
  const [storeDetails, setStoreDetails] = useState({
    title: "",
    about: "",
    address: "",
    city: "",
    gallery: [],
    thumbnail: "",
    lat: "",
    lng: "",
  });
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  useEffect(() => {
    fetchStoreDetails();
  }, []);

  const fetchStoreDetails = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get(`/getStoreDetails/${storeId}`);
      setStoreDetails({
        title: data.storeDetails.title || "",
        about: data.storeDetails.about || "",
        address: data.storeDetails.address || "",
        city: data.storeDetails.city || "",
        gallery: data.storeDetails.gallery || [],
        thumbnail: data.storeDetails.thumbnail || "",
        lat: data.storeDetails.lat || "",
        lng: data.storeDetails.lng || "",
        whatsapp: data.storeDetails.whatsapp || "",
      });
    } catch (error) {
      console.error("Failed to fetch store details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    console.log("handleChange called with:", e.target.name, e.target.value);
    setStoreDetails({ ...storeDetails, [e.target.name]: e.target.value });
  };

  const handleGalleryChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setGalleryFiles((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveGalleryImage = (indexToRemove) => {
    const imageToRemove = storeDetails.gallery[indexToRemove];
    if (imageToRemove?.id) {
      setImagesToDelete((prev) => [...prev, imageToRemove.id]);
    }

    const updatedGallery = storeDetails.gallery.filter(
      (_, index) => index !== indexToRemove,
    );
    setStoreDetails({ ...storeDetails, gallery: updatedGallery });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessages([]);
    const dataToSend = new FormData();

    dataToSend.append("title", storeDetails.title);
    dataToSend.append("about", storeDetails.about);
    dataToSend.append("address", storeDetails.address);
    dataToSend.append("city", storeDetails.city);
    dataToSend.append("lat", storeDetails.lat);
    dataToSend.append("lng", storeDetails.lng);
    dataToSend.append("whatsapp", storeDetails.whatsapp);

    galleryFiles.forEach((file, index) => {
      if (file instanceof File) {
        dataToSend.append(`gallery[${index}]`, file);
      }
    });
    if (thumbnailFile) {
      dataToSend.append("thumbnail", thumbnailFile);
    }
    imagesToDelete.forEach((id) => {
      dataToSend.append("deletedImages[]", id);
    });

    try {
      await axiosClient.post(`/updateStoreDetails/${storeId}`, dataToSend);
      navigate(ROUTES.getAdminSingleStore(storeId), {
        state: { success: "Store updated successfully!" },
      });
    } catch (err) {
      console.error("Failed to update store:", err);
      if (err.response && err.response.status === 422) {
        const errors = err.response.data.errors;
        const messages = Object.values(errors).flat();
        setErrorMessages(messages);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (errorMessages.length > 0) {
      errorMessages.forEach((err) => {
        showSnackbar(err, "error");
      });
    }
  }, [errorMessages]);

  return (
    <AdminLayout>
      <div
        className="container-fluid dashboard-content"
        style={{
          background: "var(--background-color)",
          minHeight: "100vh",
          padding: "30px 0",
        }}
      >
        {loading ? (
          <Loader />
        ) : (
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: 4,
              maxWidth: "820px",
              margin: "0 auto",
              background: "#fff",
              borderRadius: "20px",
              boxShadow: "2px 2px 10px #EDEDED",
              border: "1px solid var(--soft-pink)",
            }}
          >
            <Typography
              variant="h5"
              mb={3}
              sx={{
                fontFamily: "'Playfair Display', serif",
                color: "var(--dark-text)",
              }}
            >
              Edit Store
            </Typography>

            <TextField
              fullWidth
              label="Store Name"
              name="title"
              value={storeDetails.title}
              onChange={handleChange}
              sx={{ ...textFieldSx, mb: 2 }}
            />
            <TextField
              fullWidth
              label="About"
              name="about"
              value={storeDetails.about}
              onChange={handleChange}
              multiline
              rows={4}
              sx={{ ...textFieldSx, mb: 2 }}
            />
            <TextField
              fullWidth
              label="Whatsapp (Optional)"
              name="whatsapp"
              value={storeDetails.whatsapp}
              onChange={handleChange}
              helperText="Include country code. Example: +923001234567"
              sx={{ ...textFieldSx, mb: 3 }}
            />
            <Autocomplete
              fullWidth
              options={CITIES}
              value={storeDetails.city || null}
              onChange={(event, newValue) => {
                handleChange({
                  target: { name: "city", value: newValue || "" },
                });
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
                />
              )}
            />
            <Box sx={{ mb: 3 }}>
              {typeof window !== "undefined" ? (
                <LocationPicker
                  initialPosition={{
                    lat: storeDetails.lat,
                    lng: storeDetails.lng,
                  }}
                  onChange={(pos) => {
                    setStoreDetails((prev) => ({
                      ...prev,
                      lat: pos.lat,
                      lng: pos.lng,
                      address: pos.address,
                    }));
                  }}
                />
              ) : (
                <Typography sx={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Loading...
                </Typography>
              )}
            </Box>

            <Typography
              variant="subtitle1"
              sx={{
                mb: 1,
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                color: "var(--dark-text)",
              }}
            >
              Thumbnail Image
            </Typography>

            {storeDetails.thumbnail && (
              <Box sx={{ mb: 2 }}>
                <img
                  src={`${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail}`}
                  alt="Thumbnail"
                  style={{
                    width: 120,
                    height: 120,
                    objectFit: "cover",
                    borderRadius: 12,
                    border: "1px solid var(--soft-pink)",
                  }}
                />
              </Box>
            )}

            <Button
              variant="outlined"
              component="label"
              sx={{ ...uploadButtonSx, mb: 3 }}
            >
              Upload New Thumbnail
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => setThumbnailFile(e.target.files[0])}
              />
            </Button>

            <Typography
              variant="subtitle1"
              sx={{
                mb: 1,
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                color: "var(--dark-text)",
              }}
            >
              Existing Gallery Images
            </Typography>
            {storeDetails.gallery?.length > 0 ? (
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
                {storeDetails.gallery.map((img, idx) => (
                  <Box
                    key={img.id || idx}
                    sx={{ position: "relative", width: 100, height: 100 }}
                  >
                    <img
                      src={`${process.env.REACT_APP_IMG_URL}${img.image}`}
                      alt={`Gallery ${idx}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: 12,
                        border: "1px solid var(--soft-pink)",
                      }}
                    />
                    <Box
                      onClick={() => handleRemoveGalleryImage(idx)}
                      sx={{
                        position: "absolute",
                        top: -8,
                        right: -8,
                        background: "var(--primary-color)",
                        color: "#fff",
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        fontSize: 14,
                        fontWeight: "bold",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 4px rgba(0,0,0,0.3)",
                      }}
                    >
                      ×
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography
                variant="body2"
                sx={{
                  mb: 3,
                  fontFamily: "'Fredoka', sans-serif",
                  color: "var(--muted-text)",
                }}
              >
                No gallery images available.
              </Typography>
            )}

            <Box sx={{ mb: 3, width: "100%" }}>
              <Button variant="outlined" component="label" sx={uploadButtonSx}>
                Upload New Gallery Images
                <input
                  type="file"
                  multiple
                  hidden
                  onChange={handleGalleryChange}
                />
              </Button>
            </Box>

            <Button type="submit" variant="contained" sx={submitButtonSx}>
              Update Store
            </Button>
          </Box>
        )}
      </div>
    </AdminLayout>
  );
}

export default EditStore;
