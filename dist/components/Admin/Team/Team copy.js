"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _AuthContext = require("../../../contexts/AuthContext");
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _ActiveDeactiveSwitch = _interopRequireDefault(require("../../ActiveDeactiveSwitch/ActiveDeactiveSwitch"));
var _BackButton = _interopRequireDefault(require("../../BackButton/BackButton"));
var _DeleteButton = _interopRequireDefault(require("../../DeleteButton/DeleteButton"));
var _DummyImage = _interopRequireDefault(require("../../DummyImage/DummyImage"));
var _reactRouterDom = require("react-router-dom");
var _SnackBarContext = require("../../../contexts/SnackBarContext");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const badgeColors = ['#FFE5E5',
// light red
'#E5F4FF',
// light blue
'#E8FFE5',
// light green
'#FFF4E5',
// light orange
'#F3E5FF',
// light purple
'#FFFBE5' // light yellow
];
function TeamsPage() {
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [teamMembers, setTeamMembers] = (0, _react.useState)([]);
  const [storeServices, setStoreServices] = (0, _react.useState)([]);
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [formData, setFormData] = (0, _react.useState)({
    name: '',
    designation: '',
    email: '',
    gender: '',
    password: '',
    profileImage: null,
    id: '',
    services: []
  });
  const [alertMessage, setAlertMessage] = (0, _react.useState)('');
  const [alertMessageType, setAlertMessageType] = (0, _react.useState)('');
  const handleChange = e => {
    const {
      name,
      value,
      files
    } = e.target;
    if (name === 'profileImage') {
      setFormData({
        ...formData,
        profileImage: files[0]
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };
  (0, _react.useEffect)(() => {
    fetchTeamMembers();
  }, []);
  const fetchTeamMembers = async () => {
    setLoading(true);
    try {
      const [teamRes, serviceRes] = await Promise.all([_axiosClient.default.get(`/getTeamMember/${storeId}`), _axiosClient.default.get(`/getServices/${storeId}`)]);
      // console.log(data.store.workers);
      setTeamMembers(teamRes.data.store.workers);
      setStoreServices(serviceRes.data.services);
    } catch (error) {
      console.error('Failed to fetch services:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleToggleForm = () => {
    setFormData({
      name: '',
      designation: '',
      email: '',
      profileImage: null,
      id: ''
    });
    setShowForm(prev => !prev);
  };
  const handleFormSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSend = new FormData();
      dataToSend.append('username', formData.name);
      dataToSend.append('email', formData.email);
      dataToSend.append('password', formData.password);
      dataToSend.append('designation', formData.designation);
      dataToSend.append('gender', formData.gender);
      dataToSend.append('profileImage', formData.profileImage);
      dataToSend.append('owner_id', user.id);
      dataToSend.append('store_id', storeId);
      dataToSend.append('id', formData.id);
      formData.services.forEach(id => dataToSend.append('services[]', id));
      const {
        data
      } = await _axiosClient.default.post(`/addTeamMember`, dataToSend);
      setTeamMembers(data.store.workers);
      setAlertMessageType('success');
      setAlertMessage('Team member added');
      const timer = setTimeout(() => {
        setAlertMessage('');
        setAlertMessageType('');
      }, 3000);
      setFormData({});
      return () => clearTimeout(timer);
    } catch (error) {
      console.error('Failed to fetch memebers:', error);
    } finally {
      setLoading(false);
      setShowForm(false);
    }
  };
  const handleStatusChange = (newStatus, fetch = true) => {
    setAlertMessage(newStatus.message);
    if (newStatus.success) {
      setAlertMessageType('success');
    } else {
      setAlertMessageType('error');
    }
    if (fetch) {
      fetchTeamMembers();
    }
    const timer = setTimeout(() => {
      setAlertMessage('');
      setAlertMessageType('');
    }, 3000);
    return () => clearTimeout(timer);
  };
  const showAlert = (type, message) => {
    setAlertMessage(message);
    setAlertMessageType(type);
    const timer = setTimeout(() => {
      setAlertMessage('');
      setAlertMessageType('');
    }, 3000);
    return () => clearTimeout(timer);
  };
  const handleToggleEditForm = (user, workerServices) => {
    setFormData({
      name: user.username,
      designation: user.user_info?.designation,
      email: user.email,
      profileImage: user.user_info?.profile_image,
      id: user.id,
      gender: user.user_info?.gender,
      services: workerServices.map(ws => ws.service_id)
    });
    setShowForm(true);
  };
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, alertMessageType);
    }
  }, [alertMessage]);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content"
  }, /*#__PURE__*/_react.default.createElement(_material.Stack, {
    className: "btn_headss",
    direction: "row",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 2
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h4"
  }, "Team Members"), /*#__PURE__*/_react.default.createElement(_material.Stack, {
    direction: "row",
    gap: 2
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null), /*#__PURE__*/_react.default.createElement(_material.Button, {
    className: "dark-btn",
    variant: "contained",
    onClick: handleToggleForm
  }, showForm ? 'Cancel' : 'Add Team Member'))), showForm && /*#__PURE__*/_react.default.createElement(_material.Box, {
    component: "form",
    onSubmit: handleFormSubmit,
    sx: {
      mb: 3,
      p: 2,
      border: '1px solid #ddd',
      borderRadius: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6",
    mb: 2
  }, "Create Profile"), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Name",
    name: "name",
    value: formData.name,
    onChange: handleChange,
    sx: {
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Designation",
    name: "designation",
    value: formData.designation,
    onChange: handleChange,
    sx: {
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Email",
    name: "email",
    type: "email",
    value: formData.email,
    onChange: handleChange,
    sx: {
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Gender",
    name: "gender",
    value: formData.gender,
    onChange: handleChange,
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "male"
  }, "Male"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "female"
  }, "Female")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      mb: 1,
      color: '#555'
    }
  }, "Assign Services (worker will only be bookable for selected services)"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      border: '1px solid #ccc',
      borderRadius: 1,
      p: 1.5,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 1,
      maxHeight: 200,
      overflowY: 'auto'
    }
  }, storeServices.length === 0 && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    color: "text.secondary"
  }, "No services found"), storeServices.map(service => {
    const isSelected = formData.services?.includes(service.id);
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      key: service.id,
      onClick: () => {
        setFormData(prev => ({
          ...prev,
          services: isSelected ? prev.services.filter(id => id !== service.id) : [...(prev.services ?? []), service.id]
        }));
      },
      sx: {
        px: 1.5,
        py: 0.5,
        borderRadius: '20px',
        border: '1px solid',
        borderColor: isSelected ? '#333' : '#ddd',
        backgroundColor: isSelected ? '#333' : 'transparent',
        color: isSelected ? '#fff' : '#333',
        cursor: 'pointer',
        fontSize: '13px',
        userSelect: 'none',
        transition: 'all 0.2s'
      }
    }, service.title);
  })), formData.services?.length === 0 && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "caption",
    color: "text.secondary"
  }, "No services selected \u2014 worker will appear for all services")), !formData.id && /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Password",
    name: "password",
    type: "text",
    value: formData.password,
    onChange: handleChange,
    sx: {
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    sx: {
      mb: 2
    }
  }, "Upload Profile Image", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    name: "profileImage",
    accept: "image/*",
    hidden: true,
    onChange: handleChange
  })), formData.profileImage && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2"
  }, "Selected: ", formData.profileImage.name), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    type: "submit",
    variant: "contained",
    sx: {
      mt: 2
    }
  }, "Save Member"))), /*#__PURE__*/_react.default.createElement(_material.TableContainer, {
    component: _material.Paper
  }, /*#__PURE__*/_react.default.createElement(_material.Table, {
    "aria-label": "Services Table"
  }, /*#__PURE__*/_react.default.createElement(_material.TableHead, null, /*#__PURE__*/_react.default.createElement(_material.TableRow, null, /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    align: "left"
  }, "#"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Username"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Email"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Services"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Profile Img"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Gender"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Designation"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Status"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Edit"), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, "Delete"))), teamMembers && teamMembers.length > 0 ? teamMembers.map((singleMember, index) => /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.TableBody, {
    key: index + 1
  }, /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    align: "left"
  }, index + 1), /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    component: "th",
    scope: "row"
  }, singleMember.user?.username), /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    component: "th",
    scope: "row"
  }, singleMember.user?.email), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, singleMember.services?.length > 0 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    flexWrap: "wrap",
    gap: 0.5
  }, singleMember.services.map((ws, index) => /*#__PURE__*/_react.default.createElement(_material.Box, {
    key: ws.service_id,
    sx: {
      px: 1,
      py: 0.3,
      borderRadius: '12px',
      background: badgeColors[index % badgeColors.length],
      fontSize: '12px'
    }
  }, storeServices.find(s => s.id === ws.service_id)?.title ?? ws.service_id))) : /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "caption",
    color: "text.secondary"
  }, "All services")), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, singleMember?.user?.user_info?.profile_image ? singleMember?.user?.user_info?.signup_platform == "manual" ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${singleMember?.user?.user_info.profile_image}`,
    alt: "Profile",
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/_react.default.createElement("img", {
    src: singleMember?.user?.user_info.profile_image,
    alt: "",
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: singleMember?.user?.username
  })), /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    component: "th",
    scope: "row"
  }, singleMember.user?.user_info.gender ?? 'N/A'), /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    component: "th",
    scope: "row"
  }, singleMember.user?.user_info.designation), /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    sx: {
      color: singleMember.user?.account_status === 'active' ? 'green' : 'red',
      fontWeight: 'bold',
      textTransform: 'capitalize'
    }
  }, singleMember.user?.account_status), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    onClick: () => handleToggleEditForm(singleMember.user, singleMember.services ?? [])
  }, "Edit")), /*#__PURE__*/_react.default.createElement(_material.TableCell, null, /*#__PURE__*/_react.default.createElement(_DeleteButton.default, {
    id: singleMember.user?.id,
    url: "/deleteTeamMember",
    onStatusChange: handleStatusChange
  }))))) : /*#__PURE__*/_react.default.createElement(_material.TableBody, null, /*#__PURE__*/_react.default.createElement(_material.TableCell, {
    align: "center"
  }, "No Team"))))));
}
var _default = exports.default = TeamsPage;