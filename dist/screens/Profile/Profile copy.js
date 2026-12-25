"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _UserSidebar = _interopRequireDefault(require("../../components/UserSidebar/UserSidebar"));
var _AuthContext = require("../../contexts/AuthContext");
var _HomeOutlined = _interopRequireDefault(require("@mui/icons-material/HomeOutlined"));
var _WorkOutlineOutlined = _interopRequireDefault(require("@mui/icons-material/WorkOutlineOutlined"));
var _DummyImage = _interopRequireDefault(require("../../components/DummyImage/DummyImage"));
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _CreateOutlined = _interopRequireDefault(require("@mui/icons-material/CreateOutlined"));
var _LocationOn = _interopRequireDefault(require("@mui/icons-material/LocationOn"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function ProfilePage() {
  const {
    user,
    login,
    token
  } = (0, _AuthContext.useAuth)();
  const fileInputRef = (0, _react.useRef)(null);
  const [addressModal, setAddressModal] = (0, _react.useState)(false);
  const [addressType, setAddressType] = (0, _react.useState)('home');
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const [addressLoading, setAddressLoading] = (0, _react.useState)(false);
  const [imgLoading, setImgLoading] = (0, _react.useState)(false);
  const [loading, setLoading] = (0, _react.useState)(false);
  const [userData, setUserData] = (0, _react.useState)({});
  const [location, setLocation] = (0, _react.useState)("");
  const [formData, setFormData] = (0, _react.useState)({
    name: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: ""
  });
  (0, _react.useEffect)(() => {
    if (userData) {
      setFormData({
        name: userData.username || "",
        phoneNumber: userData.user_info?.phone_number || "",
        dateOfBirth: userData.user_info?.dob || "",
        gender: userData.user_info?.gender || ""
      });
    }
  }, [userData]);
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    if (name === "phoneNumber") {
      const numericValue = value.replace(/\D/g, "");
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };
  const handleKeyPress = e => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };
  const fetchUserDetails = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getUserDetail/${user.id}`);
      setUserData(data.user);
    } catch (error) {
      console.error('Error fetching user details ', error);
    } finally {
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    fetchUserDetails();
  }, []);
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        username: formData.name,
        phoneNumber: formData.phoneNumber,
        dob: formData.dateOfBirth,
        gender: formData.gender
      };
      const {
        data
      } = await _axiosClient.default.post(`/updateUserInfo/${user.id}`, payload);
      login(data.user, token);
      setUserData(data.user);
      setShowForm(false);
      setFormData({
        name: data.user.username,
        phoneNumber: data.user.user_info?.phone_number,
        dateOfBirth: data.user.user_info?.dob,
        gender: data.user.user_info?.gender
      });
    } catch (err) {
      console.error('error updating profile', err);
    } finally {
      setLoading(false);
    }
  };
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 500,
    bgcolor: '#FFF8F0',
    border: 'none',
    boxShadow: 24,
    p: 4,
    borderRadius: '10px'
  };
  const handleClose = () => setAddressModal(false);
  const handleClick = () => {
    fileInputRef.current.click();
  };
  const handleFileChange = async event => {
    const file = event.target.files[0];
    if (file) {
      setImgLoading(true);
      try {
        const formData = new FormData();
        formData.append('profile_image', file);
        const {
          data
        } = await _axiosClient.default.post(`/updateUserProfileImg/${user.id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        let tempUser = JSON.parse(localStorage.getItem("AUTH_USER"));
        tempUser = {
          ...tempUser,
          user_info: {
            ...tempUser.user_info,
            profile_image: data.profile_image
          }
        };
        localStorage.setItem("AUTH_USER", JSON.stringify(tempUser));
        login(tempUser, token);
      } catch (err) {
        console.error('Error updating profile img', err);
      } finally {
        setImgLoading(false);
      }
    }
  };
  const handleSubmitAddressForm = async e => {
    e.preventDefault();
    setAddressLoading(true);
    try {
      const payload = {
        address: location,
        address_type: addressType
      };
      await _axiosClient.default.post(`/addUserAddress/${user.id}`, payload);
      setLocation('');
      fetchUserDetails();
      setAddressModal(false);
    } catch (error) {
      console.error('Error adding address', error);
    } finally {
      setAddressLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile"
  }, /*#__PURE__*/_react.default.createElement(_material.Modal, {
    open: addressModal,
    onClose: handleClose,
    "aria-labelledby": "modal-modal-title",
    "aria-describedby": "modal-modal-description"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: style,
    component: "form",
    onSubmit: handleSubmitAddressForm
  }, addressLoading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    id: "modal-modal-title",
    variant: "h6",
    component: "h2"
  }, "Add ", /*#__PURE__*/_react.default.createElement("span", {
    style: {
      textTransform: 'capitalize'
    }
  }, addressType)), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6",
    sx: {
      fontSize: '16px'
    }
  }, "Address*"), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    required: true,
    margin: "normal",
    label: "Location",
    placeholder: "Add your location",
    variant: "outlined",
    value: location,
    onChange: e => setLocation(e.target.value),
    InputProps: {
      startAdornment: /*#__PURE__*/_react.default.createElement(_material.InputAdornment, {
        position: "start"
      }, /*#__PURE__*/_react.default.createElement(_LocationOn.default, {
        color: "action"
      }))
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Button, {
    type: "submit",
    variant: "contained",
    color: "primary",
    sx: {
      mt: 2,
      background: '#333333',
      padding: '15px',
      borderRadius: '10px'
    },
    fullWidth: true
  }, "Save"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex"
  }, /*#__PURE__*/_react.default.createElement(_UserSidebar.default, null), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "content"
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    className: "heading"
  }, "Profile"), userData && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "divs"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "update_profile_div"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "edit_btn"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    onClick: () => setShowForm(prev => !prev),
    sx: {
      cursor: "pointer",
      fontSize: '18px',
      color: '#D8A7B1',
      fontFamily: 'Barlow'
    }
  }, showForm ? 'Cancel' : 'Edit')), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile_img_div"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile_img"
  }, user?.user_info?.profile_image ? user?.user_info?.signup_platform == 'manual' ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${user?.user_info?.profile_image}`,
    alt: ""
  }) : /*#__PURE__*/_react.default.createElement("img", {
    src: user?.user_info?.profile_image,
    alt: ""
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: user.username,
    width: "100px",
    height: "100px"
  }), imgLoading && /*#__PURE__*/_react.default.createElement(_Loader.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile_img_edit",
    onClick: handleClick,
    sx: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/_react.default.createElement(_CreateOutlined.default, null)), /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    accept: "image/*",
    ref: fileInputRef,
    style: {
      display: "none"
    },
    onChange: handleFileChange
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "name"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    className: "heading"
  }, userData.username)), /*#__PURE__*/_react.default.createElement("hr", null), showForm ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "editForm"
  }, /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement(_material.Stack, {
    spacing: 2
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Name",
    name: "name",
    value: formData.name,
    onChange: handleChange,
    fullWidth: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Phone Number",
    name: "phoneNumber",
    value: formData.phoneNumber,
    onChange: handleChange,
    onKeyPress: handleKeyPress,
    fullWidth: true,
    type: "number",
    inputProps: {
      maxLength: 15
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Date of Birth",
    name: "dateOfBirth",
    type: "date",
    value: formData.dateOfBirth,
    onChange: handleChange,
    InputLabelProps: {
      shrink: true
    },
    fullWidth: true,
    inputProps: {
      max: new Date().toISOString().split("T")[0]
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    label: "Gender",
    name: "gender",
    value: formData.gender,
    onChange: handleChange,
    fullWidth: true
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: ""
  }, "Select Gender"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "male"
  }, "Male"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "female"
  }, "Female"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "other"
  }, "Other")), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    type: "submit",
    sx: {
      backgrouond: '#D8A7B1'
    }
  }, "Update")))) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "infoDiv"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Name")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      textTransform: 'capitalize'
    },
    className: "heading"
  }, userData.username))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Mobile Number")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, userData.user_info?.phone_number ?? '-'))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Email")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, userData.email))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Date of birth")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, userData.user_info?.dob ?? '-'))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Gender")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      textTransform: 'capitalize'
    },
    className: "heading"
  }, userData.user_info?.gender ?? '-'))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "addressBoxMain"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    className: "heading"
  }, "My Address"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "addressDivs"
  }, userData?.user_info?.home_address ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_HomeOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address_info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Home")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, userData?.user_info?.home_address)))) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address",
    onClick: () => {
      setAddressModal(true);
      setAddressType('home');
      setLocation('');
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_HomeOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address_info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Home")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, "Add a home adddress")))), userData?.user_info?.work_address ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_WorkOutlineOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address_info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Work")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, userData?.user_info?.work_address)))) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address",
    onClick: () => {
      setAddressModal(true);
      setAddressType('work');
      setLocation('');
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_WorkOutlineOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "address_info"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "label"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    className: "heading"
  }, "Work")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "value"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "heading"
  }, "Add a work adddress")))))))))));
}
var _default = exports.default = ProfilePage;