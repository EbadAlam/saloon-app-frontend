"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _reactRouterDom = require("react-router-dom");
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _material = require("@mui/material");
var _routes = require("../../../routes");
var _LocationPicker = _interopRequireDefault(require("../../LocationPicker/LocationPicker"));
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _cities = require("../../../Utils/cities");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    background: "#fff",
    fontFamily: "'Fredoka', sans-serif",
    "& fieldset": {
      borderColor: "var(--soft-pink)"
    },
    "&:hover fieldset": {
      borderColor: "var(--primary-color)"
    },
    "&.Mui-focused fieldset": {
      borderColor: "var(--primary-color)"
    }
  },
  "& .MuiInputLabel-root": {
    fontFamily: "'Fredoka', sans-serif"
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "var(--primary-color)"
  },
  "& .MuiFormHelperText-root": {
    fontFamily: "'Fredoka', sans-serif",
    color: "var(--muted-text)"
  }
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
    background: "rgba(212, 163, 115, 0.08)"
  }
};
const submitButtonSx = {
  borderRadius: "12px",
  padding: "12px 30px",
  fontFamily: "'Fredoka', sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  textTransform: "none",
  boxShadow: "none",
  background: "linear-gradient(150deg, var(--primary-color), var(--secondary-color))",
  "&:hover": {
    background: "linear-gradient(250deg, var(--primary-color), var(--secondary-color))",
    boxShadow: "none"
  }
};
function EditStore() {
  const navigate = (0, _reactRouterDom.useNavigate)();
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [errorMessages, setErrorMessages] = (0, _react.useState)([]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [storeDetails, setStoreDetails] = (0, _react.useState)({
    title: "",
    about: "",
    address: "",
    city: "",
    gallery: [],
    thumbnail: "",
    lat: "",
    lng: ""
  });
  const [galleryFiles, setGalleryFiles] = (0, _react.useState)([]);
  const [imagesToDelete, setImagesToDelete] = (0, _react.useState)([]);
  const [thumbnailFile, setThumbnailFile] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    fetchStoreDetails();
  }, []);
  const fetchStoreDetails = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getStoreDetails/${storeId}`);
      setStoreDetails({
        title: data.storeDetails.title || "",
        about: data.storeDetails.about || "",
        address: data.storeDetails.address || "",
        city: data.storeDetails.city || "",
        gallery: data.storeDetails.gallery || [],
        thumbnail: data.storeDetails.thumbnail || "",
        lat: data.storeDetails.lat || "",
        lng: data.storeDetails.lng || "",
        whatsapp: data.storeDetails.whatsapp || ""
      });
    } catch (error) {
      console.error("Failed to fetch store details:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = e => {
    console.log("handleChange called with:", e.target.name, e.target.value);
    setStoreDetails({
      ...storeDetails,
      [e.target.name]: e.target.value
    });
  };
  const handleGalleryChange = e => {
    const newFiles = Array.from(e.target.files);
    setGalleryFiles(prev => [...prev, ...newFiles]);
  };
  const handleRemoveGalleryImage = indexToRemove => {
    const imageToRemove = storeDetails.gallery[indexToRemove];
    if (imageToRemove?.id) {
      setImagesToDelete(prev => [...prev, imageToRemove.id]);
    }
    const updatedGallery = storeDetails.gallery.filter((_, index) => index !== indexToRemove);
    setStoreDetails({
      ...storeDetails,
      gallery: updatedGallery
    });
  };
  const handleSubmit = async e => {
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
    imagesToDelete.forEach(id => {
      dataToSend.append("deletedImages[]", id);
    });
    try {
      await _axiosClient.default.post(`/updateStoreDetails/${storeId}`, dataToSend);
      navigate(_routes.ROUTES.getAdminSingleStore(storeId), {
        state: {
          success: "Store updated successfully!"
        }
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
  (0, _react.useEffect)(() => {
    if (errorMessages.length > 0) {
      errorMessages.forEach(err => {
        showSnackbar(err, "error");
      });
    }
  }, [errorMessages]);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content",
    style: {
      background: "var(--background-color)",
      minHeight: "100vh",
      padding: "30px 0"
    }
  }, loading ? /*#__PURE__*/_react.default.createElement(_Loader.default, null) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    component: "form",
    onSubmit: handleSubmit,
    sx: {
      p: 4,
      maxWidth: "820px",
      margin: "0 auto",
      background: "#fff",
      borderRadius: "20px",
      boxShadow: "2px 2px 10px #EDEDED",
      border: "1px solid var(--soft-pink)"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h5",
    mb: 3,
    sx: {
      fontFamily: "'Playfair Display', serif",
      color: "var(--dark-text)"
    }
  }, "Edit Store"), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Store Name",
    name: "title",
    value: storeDetails.title,
    onChange: handleChange,
    sx: {
      ...textFieldSx,
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "About",
    name: "about",
    value: storeDetails.about,
    onChange: handleChange,
    multiline: true,
    rows: 4,
    sx: {
      ...textFieldSx,
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Whatsapp (Optional)",
    name: "whatsapp",
    value: storeDetails.whatsapp,
    onChange: handleChange,
    helperText: "Include country code. Example: +923001234567",
    sx: {
      ...textFieldSx,
      mb: 3
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Autocomplete, {
    fullWidth: true,
    options: _cities.CITIES,
    value: storeDetails.city || null,
    onChange: (event, newValue) => {
      handleChange({
        target: {
          name: "city",
          value: newValue || ""
        }
      });
    },
    disabled: loading,
    renderInput: params => /*#__PURE__*/_react.default.createElement(_material.TextField, _extends({}, params, {
      label: "City",
      name: "city",
      margin: "normal",
      required: true,
      placeholder: "Search city..."
    }))
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 3
    }
  }, typeof window !== "undefined" ? /*#__PURE__*/_react.default.createElement(_LocationPicker.default, {
    initialPosition: {
      lat: storeDetails.lat,
      lng: storeDetails.lng
    },
    onChange: pos => {
      setStoreDetails(prev => ({
        ...prev,
        lat: pos.lat,
        lng: pos.lng,
        address: pos.address
      }));
    }
  }) : /*#__PURE__*/_react.default.createElement(_material.Typography, {
    sx: {
      fontFamily: "'Fredoka', sans-serif"
    }
  }, "Loading...")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle1",
    sx: {
      mb: 1,
      fontFamily: "'Playfair Display', serif",
      fontSize: "20px",
      color: "var(--dark-text)"
    }
  }, "Thumbnail Image"), storeDetails.thumbnail && /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail}`,
    alt: "Thumbnail",
    style: {
      width: 120,
      height: 120,
      objectFit: "cover",
      borderRadius: 12,
      border: "1px solid var(--soft-pink)"
    }
  })), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    sx: {
      ...uploadButtonSx,
      mb: 3
    }
  }, "Upload New Thumbnail", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    hidden: true,
    accept: "image/*",
    onChange: e => setThumbnailFile(e.target.files[0])
  })), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle1",
    sx: {
      mb: 1,
      fontFamily: "'Playfair Display', serif",
      fontSize: "20px",
      color: "var(--dark-text)"
    }
  }, "Existing Gallery Images"), storeDetails.gallery?.length > 0 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: "flex",
      gap: 2,
      flexWrap: "wrap",
      mb: 3
    }
  }, storeDetails.gallery.map((img, idx) => /*#__PURE__*/_react.default.createElement(_material.Box, {
    key: img.id || idx,
    sx: {
      position: "relative",
      width: 100,
      height: 100
    }
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${img.image}`,
    alt: `Gallery ${idx}`,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: 12,
      border: "1px solid var(--soft-pink)"
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    onClick: () => handleRemoveGalleryImage(idx),
    sx: {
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
      boxShadow: "0 0 4px rgba(0,0,0,0.3)"
    }
  }, "\xD7")))) : /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      mb: 3,
      fontFamily: "'Fredoka', sans-serif",
      color: "var(--muted-text)"
    }
  }, "No gallery images available."), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 3,
      width: "100%"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    sx: uploadButtonSx
  }, "Upload New Gallery Images", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    multiple: true,
    hidden: true,
    onChange: handleGalleryChange
  }))), /*#__PURE__*/_react.default.createElement(_material.Button, {
    type: "submit",
    variant: "contained",
    sx: submitButtonSx
  }, "Update Store"))));
}
var _default = exports.default = EditStore;