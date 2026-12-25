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
var _DeleteButton = _interopRequireDefault(require("../../DeleteButton/DeleteButton"));
var _DummyImage = _interopRequireDefault(require("../../DummyImage/DummyImage"));
var _reactRouterDom = require("react-router-dom");
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
var _routes = require("../../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
// const badgeColors = ['#FFE5E5','#E5F4FF','#E8FFE5','#FFF4E5','#F3E5FF','#FFFBE5'];
const badgeColors = ["#CFFAFE",
// Cyan
"#FFE4E6",
// Rose
"#DBEAFE",
// Blue
"#DCFCE7",
// Green
"#FEF3C7",
// Amber
"#F3E8FF",
// Purple
"#FCE7F3",
// Pink
"#CCFBF1",
// Teal
"#E0F2FE",
// Sky
"#ECFCCB",
// Lime
"#FDE68A",
// Yellow
"#FEE2E2",
// Red
"#EDE9FE",
// Violet
"#D1FAE5",
// Emerald
"#FFEDD5",
// Orange
"#FAE8FF" // Fuchsia
];
const S = {
  page: {
    padding: "24px",
    background: "#f5f4f0",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px"
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  backBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    border: "1px solid #1a1a2e",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  pageTitle: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#1a1a2e"
  },
  addBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  cancelBtn: {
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
    fontWeight: 500
  },
  form: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "20px",
    marginBottom: "20px"
  },
  formTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#1a1a2e",
    marginBottom: "16px"
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "12px"
  },
  label: {
    fontSize: "12px",
    color: "#888",
    marginBottom: "6px",
    fontWeight: 500
  },
  servicesBox: {
    border: "1px solid #e0dfd8",
    borderRadius: "8px",
    padding: "12px",
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    maxHeight: "160px",
    overflowY: "auto"
  },
  serviceChipActive: {
    padding: "4px 12px",
    borderRadius: "20px",
    border: "1px solid #1a1a2e",
    background: "#1a1a2e",
    color: "#fff",
    cursor: "pointer",
    fontSize: "12px",
    userSelect: "none"
  },
  serviceChipInactive: {
    padding: "4px 12px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    background: "transparent",
    color: "#555",
    cursor: "pointer",
    fontSize: "12px",
    userSelect: "none"
  },
  uploadBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 16px",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    border: "1px solid #1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500,
    marginBottom: "8px"
  },
  saveBtn: {
    marginTop: "16px",
    padding: "8px 20px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    overflow: "hidden"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px"
  },
  th: {
    padding: "12px 14px",
    textAlign: "left",
    color: "#888",
    fontWeight: 500,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    borderBottom: "1px solid #f0efe8"
  },
  td: {
    padding: "12px 14px",
    color: "#1a1a2e",
    fontSize: "13px",
    borderBottom: "0.5px solid #f5f4f0",
    verticalAlign: "middle"
  },
  tdNum: {
    padding: "12px 14px",
    color: "#aaa",
    fontSize: "12px",
    borderBottom: "0.5px solid #f5f4f0",
    verticalAlign: "middle"
  },
  badgeActive: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#eaf3de",
    color: "#27500a"
  },
  badgeInactive: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#fcebeb",
    color: "#791f1f"
  },
  editBtn: {
    padding: "5px 14px",
    borderRadius: "7px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: 500
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    objectFit: "cover"
  }
};
function TeamsPage() {
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [teamMembers, setTeamMembers] = (0, _react.useState)([]);
  const [storeName, setStoreName] = (0, _react.useState)("");
  const [storeServices, setStoreServices] = (0, _react.useState)([]);
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [formData, setFormData] = (0, _react.useState)({
    name: "",
    designation: "",
    email: "",
    gender: "",
    password: "",
    profileImage: null,
    id: "",
    services: []
  });
  const handleChange = e => {
    const {
      name,
      value,
      files
    } = e.target;
    if (name === "profileImage") {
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
      setTeamMembers(teamRes.data.store.workers);
      setStoreServices(serviceRes.data.services);
      setStoreName(teamRes.data.store.title);
    } catch (error) {
      console.error("Failed to fetch team:", error);
    } finally {
      setLoading(false);
    }
  };
  const resetForm = () => setFormData({
    name: "",
    designation: "",
    email: "",
    gender: "",
    password: "",
    profileImage: null,
    id: "",
    services: []
  });
  const handleToggleForm = () => {
    resetForm();
    setShowForm(prev => !prev);
  };
  const handleFormSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSend = new FormData();
      dataToSend.append("username", formData.name);
      dataToSend.append("email", formData.email);
      dataToSend.append("password", formData.password);
      dataToSend.append("designation", formData.designation);
      dataToSend.append("gender", formData.gender);
      dataToSend.append("profileImage", formData.profileImage);
      dataToSend.append("owner_id", user.id);
      dataToSend.append("store_id", storeId);
      dataToSend.append("id", formData.id);
      formData.services.forEach(id => dataToSend.append("services[]", id));
      const {
        data
      } = await _axiosClient.default.post(`/addTeamMember`, dataToSend);
      setTeamMembers(data.store.workers);
      showSnackbar("Team member saved", "success");
      resetForm();
    } catch (error) {
      console.error("Failed to save member:", error);
      showSnackbar("Failed to save member", "error");
    } finally {
      setLoading(false);
      setShowForm(false);
    }
  };
  const handleStatusChange = (newStatus, fetch = true) => {
    showSnackbar(newStatus.message, newStatus.success ? "success" : "error");
    if (fetch) fetchTeamMembers();
  };
  const handleToggleEditForm = (u, workerServices) => {
    setFormData({
      name: u.username,
      designation: u.user_info?.designation,
      email: u.email,
      profileImage: u.user_info?.profile_image,
      id: u.id,
      gender: u.user_info?.gender,
      services: workerServices.map(ws => ws.service_id)
    });
    setShowForm(true);
  };
  const toggleService = serviceId => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId) ? prev.services.filter(id => id !== serviceId) : [...prev.services, serviceId]
    }));
  };
  const getBadgeColor = serviceId => {
    const index = String(serviceId).split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % badgeColors.length;
    return badgeColors[index];
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.nav
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.backBtn,
    onClick: () => window.history.back()
  }, /*#__PURE__*/_react.default.createElement(_ArrowBack.default, {
    style: {
      fontSize: 14
    }
  }), " Back"), /*#__PURE__*/_react.default.createElement("span", {
    style: {
      color: "#bbb",
      fontSize: "13px"
    }
  }, "\u203A"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.adminStores,
    style: S.crumb
  }, "Stores"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.sep
  }, "\u203A"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminSingleStore(storeId),
    style: S.crumb
  }, storeName || "..."), /*#__PURE__*/_react.default.createElement("span", {
    style: S.sep
  }, "\u203A"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.crumbActive
  }, "Team Members")), /*#__PURE__*/_react.default.createElement("button", {
    style: showForm ? S.cancelBtn : S.addBtn,
    onClick: handleToggleForm
  }, showForm ? "Cancel" : "+ Add Team Member")), showForm && /*#__PURE__*/_react.default.createElement("div", {
    style: S.form
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.formTitle
  }, formData.id ? "Edit Member" : "Add Member"), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleFormSubmit
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.grid2
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Name",
    name: "name",
    value: formData.name,
    onChange: handleChange,
    size: "small",
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Designation",
    name: "designation",
    value: formData.designation,
    onChange: handleChange,
    size: "small"
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Email",
    name: "email",
    type: "email",
    value: formData.email,
    onChange: handleChange,
    size: "small",
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Gender",
    name: "gender",
    value: formData.gender,
    onChange: handleChange,
    size: "small"
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "male"
  }, "Male"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "female"
  }, "Female")), !formData.id && /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Password",
    name: "password",
    type: "text",
    value: formData.password,
    onChange: handleChange,
    size: "small",
    required: true
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: {
      marginBottom: "12px"
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.label
  }, "Assign services", " ", /*#__PURE__*/_react.default.createElement("span", {
    style: {
      color: "#bbb",
      fontWeight: 400
    }
  }, "(worker will only be bookable for selected services)")), /*#__PURE__*/_react.default.createElement("div", {
    style: S.servicesBox
  }, storeServices.length === 0 && /*#__PURE__*/_react.default.createElement("span", {
    style: {
      fontSize: "13px",
      color: "#aaa"
    }
  }, "No services found"), storeServices.map(service => {
    const isSelected = formData.services?.includes(service.id);
    return /*#__PURE__*/_react.default.createElement("span", {
      key: service.id,
      style: isSelected ? S.serviceChipActive : S.serviceChipInactive,
      onClick: () => toggleService(service.id)
    }, service.title);
  })), formData.services?.length === 0 && /*#__PURE__*/_react.default.createElement("span", {
    style: {
      fontSize: "11px",
      color: "#aaa"
    }
  }, "No services selected \u2014 worker will appear for all services")), /*#__PURE__*/_react.default.createElement("label", {
    style: S.uploadBtn
  }, "Upload profile image", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    name: "profileImage",
    accept: "image/*",
    hidden: true,
    onChange: handleChange
  })), formData.profileImage?.name && /*#__PURE__*/_react.default.createElement("div", {
    style: {
      fontSize: "12px",
      color: "#888",
      marginBottom: "8px"
    }
  }, "Selected: ", formData.profileImage.name), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.saveBtn
  }, formData.id ? "Update Member" : "Save Member")))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, ["#", "Name", "Email", "Services", "Photo", "Gender", "Designation", "Status", "Edit", ""].map(h => /*#__PURE__*/_react.default.createElement("th", {
    key: h,
    style: S.th
  }, h)))), /*#__PURE__*/_react.default.createElement("tbody", null, teamMembers && teamMembers.length > 0 ? teamMembers.map((m, i) => /*#__PURE__*/_react.default.createElement("tr", {
    key: m.user?.id
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, i + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, m.user?.username), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      color: "#555"
    }
  }, m.user?.email), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, m.services?.length > 0 ? /*#__PURE__*/_react.default.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "4px"
    }
  }, m.services.map((ws, idx) => /*#__PURE__*/_react.default.createElement("span", {
    key: ws.service_id,
    style: {
      padding: "2px 10px",
      borderRadius: "12px",
      background: getBadgeColor(ws.service_id),
      fontSize: "11px"
    }
  }, storeServices.find(s => s.id === ws.service_id)?.title ?? ws.service_id))) : /*#__PURE__*/_react.default.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#aaa"
    }
  }, "All services")), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, m.user?.user_info?.profile_image ? /*#__PURE__*/_react.default.createElement("img", {
    src: m.user.user_info.signup_platform === "manual" ? `${process.env.REACT_APP_IMG_URL}/${m.user.user_info.profile_image}` : m.user.user_info.profile_image,
    alt: "Profile",
    style: S.avatar
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: m.user?.username
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, m.user?.user_info?.gender ?? "—"), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, m.user?.user_info?.designation ?? "—"), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: m.user?.account_status === "active" ? S.badgeActive : S.badgeInactive
  }, m.user?.account_status)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.editBtn,
    onClick: () => handleToggleEditForm(m.user, m.services ?? [])
  }, "Edit")), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_DeleteButton.default, {
    id: m.user?.id,
    url: "/deleteTeamMember",
    onStatusChange: handleStatusChange
  })))) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 10,
    style: {
      ...S.td,
      textAlign: "center",
      color: "#aaa",
      padding: "32px"
    }
  }, "No team members")))))));
}
var _default = exports.default = TeamsPage;