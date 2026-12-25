"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _reactRouterDom = require("react-router-dom");
var _AuthContext = require("../../../../contexts/AuthContext");
var _axiosClient = _interopRequireDefault(require("../../../../axios-client"));
var _Layout = _interopRequireDefault(require("../../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../../Loader/Loader"));
var _BackButton = _interopRequireDefault(require("../../../BackButton/BackButton"));
var _DummyImage = _interopRequireDefault(require("../../../DummyImage/DummyImage"));
var _DeleteButton = _interopRequireDefault(require("../../../DeleteButton/DeleteButton"));
var _routes = require("../../../../routes");
var _SnackBarContext = require("../../../../contexts/SnackBarContext");
var _ReloadButton = _interopRequireDefault(require("../../../ReloadButton/ReloadButton"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const S = {
  page: {
    padding: '24px',
    background: '#f5f4f0',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px'
  },
  title: {
    fontSize: '20px',
    fontWeight: 600,
    color: '#1a1a2e',
    margin: 0
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  addBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 18px',
    borderRadius: '8px',
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500
  },
  form: {
    background: '#fff',
    borderRadius: '12px',
    border: '0.5px solid #e0dfd8',
    padding: '20px',
    marginBottom: '20px'
  },
  formTitle: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#1a1a2e',
    marginBottom: '14px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '12px'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '0.5px solid #e0dfd8',
    fontSize: '13px',
    boxSizing: 'border-box'
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '0.5px solid #e0dfd8',
    fontSize: '13px',
    background: '#fff',
    color: '#1a1a2e',
    boxSizing: 'border-box'
  },
  uploadBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    borderRadius: '8px',
    background: '#fff',
    color: '#1a1a2e',
    border: '1px solid #1a1a2e',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500,
    marginBottom: '12px'
  },
  fileName: {
    fontSize: '12px',
    color: '#888',
    marginLeft: '10px'
  },
  saveBtn: {
    marginTop: '6px',
    padding: '9px 20px',
    borderRadius: '8px',
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500
  },
  toolbarRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '32px',
    marginBottom: '16px',
    flexWrap: 'wrap',
    gap: '12px'
  },
  bulkGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '260px'
  },
  applyBtn: {
    padding: '9px 18px',
    borderRadius: '8px',
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500,
    whiteSpace: 'nowrap'
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },
  filterInput: {
    padding: '9px 12px',
    borderRadius: '8px',
    border: '0.5px solid #e0dfd8',
    fontSize: '13px',
    background: '#fff',
    color: '#1a1a2e',
    width: '160px',
    boxSizing: 'border-box'
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    border: '0.5px solid #e0dfd8',
    overflow: 'hidden',
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
    minWidth: '1100px'
  },
  th: {
    padding: '12px 14px',
    textAlign: 'left',
    color: '#888',
    fontWeight: 500,
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    borderBottom: '1px solid #f0efe8',
    whiteSpace: 'nowrap'
  },
  td: {
    padding: '12px 14px',
    color: '#1a1a2e',
    fontSize: '13px',
    borderBottom: '0.5px solid #f5f4f0',
    verticalAlign: 'middle'
  },
  tdNum: {
    padding: '12px 14px',
    color: '#aaa',
    fontSize: '12px',
    borderBottom: '0.5px solid #f5f4f0'
  },
  badge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: '999px',
    fontSize: '10px',
    fontWeight: 500,
    marginLeft: '8px'
  },
  badgeVerified: {
    background: '#eaf3de',
    color: '#27500a'
  },
  badgeUnverified: {
    background: '#f0efe8',
    color: '#888'
  },
  statusText: {
    fontWeight: 600,
    fontSize: '12px',
    textTransform: 'capitalize'
  },
  editBtn: {
    padding: '5px 14px',
    borderRadius: '7px',
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    fontSize: '12px',
    cursor: 'pointer',
    fontWeight: 500
  },
  avatarImg: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    objectFit: 'cover'
  },
  storeLink: {
    display: 'block',
    color: '#1a1a2e',
    fontSize: '12px',
    textDecoration: 'underline'
  }
};
function UsersPage() {
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [users, setUsers] = (0, _react.useState)([]);
  const [pagination, setPagination] = (0, _react.useState)({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  const [stores, setStores] = (0, _react.useState)([]);
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const location = (0, _reactRouterDom.useLocation)();
  const [highlightId, setHighlightId] = (0, _react.useState)(location.state?.highlightId ?? '');
  const [alertOpen, setAlertOpen] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const highlightedRef = (0, _react.useRef)(null);
  const [selectAll, setSelectAll] = (0, _react.useState)(false);
  const [formData, setFormData] = (0, _react.useState)({
    name: '',
    designation: '',
    email: '',
    role: '',
    password: '',
    profileImage: null,
    id: null,
    allowed_store: 1,
    store_id: null
  });
  const [search, setSearch] = (0, _react.useState)('');
  const [roleFilter, setRoleFilter] = (0, _react.useState)('');
  const [statusFilter, setStatusFilter] = (0, _react.useState)('');
  const [selectedOption, setSelectedOption] = (0, _react.useState)('active');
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
    const fetchStores = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get('/getStoresAdmin/');
        setStores(data.stores);
      } catch (error) {
        console.error('Failed to fetch stores:', error);
      }
    };
    fetchStores();
    fetchTeamMembers();
  }, []);
  const fetchTeamMembers = async (page = 1) => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getAllUsers?page=${page}`);
      setUsers(data.users.data);
      setPagination({
        current_page: data.users.current_page,
        last_page: data.users.last_page,
        total: data.users.total
      });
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
      role: '',
      password: '',
      profileImage: null,
      id: null,
      allowed_store: 1,
      store_id: null
    });
    setShowForm(prev => !prev);
  };
  const handleToggleEditForm = singleUser => {
    setFormData({
      id: singleUser.id,
      name: singleUser.username,
      role: singleUser.user_info?.role,
      designation: singleUser.user_info?.designation,
      email: singleUser.email,
      allowed_store: singleUser.user_info?.allowed,
      password: '',
      profileImage: null,
      store_id: null
    });
    setShowForm(true);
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
      dataToSend.append('role', formData.role);
      dataToSend.append('profileImage', formData.profileImage);
      dataToSend.append('owner_id', user.id);
      dataToSend.append('store_id', formData.store_id);
      dataToSend.append('id', formData.id);
      dataToSend.append('allowed', formData.allowed_store);
      const {
        data
      } = await _axiosClient.default.post(`/addEditUserAdmin`, dataToSend);
      if (data.success) {
        showAlert('success', formData.id ? 'User updated' : 'User added');
        fetchTeamMembers();
        setFormData({});
        setShowForm(false);
      }
    } catch (error) {
      console.error('Failed to add members:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleStatusChange = (newStatus, fetch = true) => {
    showAlert(newStatus.success ? 'success' : 'error', newStatus.message);
    if (fetch) fetchTeamMembers();
  };
  const handleStatusChangeStatus = async (id, newStatus) => {
    setLoading(true);
    try {
      const payload = {
        status: newStatus
      };
      const {
        data
      } = await _axiosClient.default.put(`/updateUserStatus/${id}`, payload);
      setLoading(false);
      handleStatusChange(data);
    } catch (error) {
      console.error('Error updating user status ', error);
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    if (!loading && highlightedRef.current) {
      highlightedRef.current.classList.add('blink-highlight');
      const timeout = setTimeout(() => {
        highlightedRef.current.classList.remove('blink-highlight');
        setHighlightId(null);
      }, 2400);
      return () => clearTimeout(timeout);
    }
  }, [highlightId, loading, users]);
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, alertMessageType);
    }
  }, [alertMessage]);
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.username.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter ? u.user_info?.role === roleFilter : true;
    const matchesStatus = statusFilter ? u.account_status === statusFilter : true;
    return matchesSearch && matchesRole && matchesStatus;
  });
  const handleSelectAll = event => {
    const isChecked = event.target.checked;
    setSelectAll(isChecked);
    setUsers(users.map(u => ({
      ...u,
      isChecked
    })));
  };
  const handleCheckboxChange = (event, userId) => {
    const isChecked = event.target.checked;
    setUsers(users.map(u => u.id === userId ? {
      ...u,
      isChecked
    } : u));
  };
  const handleOptionChange = event => setSelectedOption(event.target.value);
  const handleApply = () => {
    if (selectedOption === 'delete') {
      setAlertOpen(true);
    } else {
      bulkActionFunction();
    }
  };
  const showAlert = (alertType, message) => {
    setAlertMessage(message);
    setAlertMessageType(alertType);
    const timer = setTimeout(() => {
      setAlertMessage('');
      setAlertMessageType('');
    }, 3000);
    return () => clearTimeout(timer);
  };
  const bulkActionFunction = async () => {
    const selectedIds = filteredUsers.filter(u => u.isChecked).map(u => u.id);
    if (selectedIds.length === 0) {
      showAlert('error', 'Select any user to update');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        model: 'User',
        selectedIds,
        action: selectedOption
      };
      const {
        data
      } = await _axiosClient.default.post('/bulkOptionPerform', payload);
      showAlert('success', data.message || 'Bulk action perform');
      fetchTeamMembers();
      setSelectAll(false);
      setSelectedOption('active');
      setUsers(users.map(u => ({
        ...u,
        isChecked: false
      })));
    } catch (error) {
      console.error('Error performing bulk options ', error);
    } finally {
      setLoading(false);
      setAlertOpen(false);
    }
  };
  const handlePageChange = (e, page) => {
    fetchTeamMembers(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, /*#__PURE__*/_react.default.createElement(_material.Dialog, {
    open: alertOpen,
    onClose: () => setAlertOpen(false)
  }, /*#__PURE__*/_react.default.createElement(_material.DialogTitle, null, "Confirm Deletion"), /*#__PURE__*/_react.default.createElement(_material.DialogContent, null, /*#__PURE__*/_react.default.createElement(_material.DialogContentText, null, "Are you sure you want to delete these users? This action cannot be undone.")), /*#__PURE__*/_react.default.createElement(_material.DialogActions, null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    onClick: () => setAlertOpen(false)
  }, "Cancel"), /*#__PURE__*/_react.default.createElement(_material.Button, {
    color: "error",
    onClick: bulkActionFunction,
    autoFocus: true
  }, "Delete"))), loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Users"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null), /*#__PURE__*/_react.default.createElement("button", {
    style: S.addBtn,
    onClick: handleToggleForm
  }, showForm ? 'Cancel' : '+ Add User'))), showForm && /*#__PURE__*/_react.default.createElement("div", {
    style: S.form
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.formTitle
  }, "Create Profile"), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleFormSubmit
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.formGrid
  }, /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    placeholder: "Name",
    name: "name",
    value: formData.name || '',
    onChange: handleChange,
    required: true
  }), /*#__PURE__*/_react.default.createElement("select", {
    style: S.select,
    name: "role",
    value: formData.role || '',
    onChange: handleChange
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "Select Role"), /*#__PURE__*/_react.default.createElement("option", {
    value: "owner"
  }, "Owner"), /*#__PURE__*/_react.default.createElement("option", {
    value: "customer"
  }, "Customer"), /*#__PURE__*/_react.default.createElement("option", {
    value: "worker"
  }, "Worker")), formData.role === 'worker' && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    placeholder: "Designation",
    name: "designation",
    value: formData.designation || '',
    onChange: handleChange
  }), !formData.id && stores && stores.length > 0 && /*#__PURE__*/_react.default.createElement("select", {
    style: S.select,
    name: "store_id",
    value: formData.store_id || '',
    onChange: handleChange
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "Select Store"), stores.map(singleStore => /*#__PURE__*/_react.default.createElement("option", {
    key: singleStore.id,
    value: singleStore.id
  }, singleStore.title)))), formData.role === 'owner' && /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "number",
    placeholder: "Allowed Store",
    name: "allowed_store",
    value: formData.allowed_store || '',
    onChange: handleChange
  }), /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "email",
    placeholder: "Email",
    name: "email",
    value: formData.email || '',
    onChange: handleChange,
    required: true
  }), formData.id == null && /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    placeholder: "Password",
    name: "password",
    value: formData.password || '',
    onChange: handleChange
  })), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("label", {
    style: S.uploadBtn
  }, "Upload Profile Image", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    name: "profileImage",
    accept: "image/*",
    hidden: true,
    onChange: handleChange
  })), formData.profileImage && /*#__PURE__*/_react.default.createElement("span", {
    style: S.fileName
  }, "Selected: ", formData.profileImage.name)), /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.saveBtn
  }, "Save User"))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.toolbarRow
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.bulkGroup
  }, /*#__PURE__*/_react.default.createElement("select", {
    style: S.select,
    value: selectedOption,
    onChange: handleOptionChange
  }, ['active', 'deactive', 'verify', 'suspend', 'delete'].map(status => /*#__PURE__*/_react.default.createElement("option", {
    key: status,
    value: status
  }, status.charAt(0).toUpperCase() + status.slice(1)))), /*#__PURE__*/_react.default.createElement("button", {
    style: S.applyBtn,
    onClick: handleApply
  }, "Save")), /*#__PURE__*/_react.default.createElement("div", {
    style: S.filterGroup
  }, /*#__PURE__*/_react.default.createElement(_ReloadButton.default, {
    onReload: fetchTeamMembers
  }), /*#__PURE__*/_react.default.createElement("input", {
    style: S.filterInput,
    type: "text",
    placeholder: "Search",
    value: search,
    onChange: e => setSearch(e.target.value)
  }), /*#__PURE__*/_react.default.createElement("select", {
    style: {
      ...S.filterInput,
      width: '130px'
    },
    value: roleFilter,
    onChange: e => setRoleFilter(e.target.value)
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "All Roles"), /*#__PURE__*/_react.default.createElement("option", {
    value: "owner"
  }, "Owner"), /*#__PURE__*/_react.default.createElement("option", {
    value: "customer"
  }, "Customer"), /*#__PURE__*/_react.default.createElement("option", {
    value: "worker"
  }, "Worker")), /*#__PURE__*/_react.default.createElement("select", {
    style: {
      ...S.filterInput,
      width: '130px'
    },
    value: statusFilter,
    onChange: e => setStatusFilter(e.target.value)
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "All Status"), /*#__PURE__*/_react.default.createElement("option", {
    value: "active"
  }, "Active"), /*#__PURE__*/_react.default.createElement("option", {
    value: "deactive"
  }, "Deactive"), /*#__PURE__*/_react.default.createElement("option", {
    value: "suspend"
  }, "Suspend")))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, /*#__PURE__*/_react.default.createElement("input", {
    id: "selectAllBoxes",
    type: "checkbox",
    onChange: handleSelectAll,
    checked: selectAll
  })), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "#"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Username"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Email"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Profile Img"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Designation"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Store"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Allowed Stores"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Change Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Edit"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Delete"))), /*#__PURE__*/_react.default.createElement("tbody", null, filteredUsers && filteredUsers.length > 0 ? filteredUsers.map((singleUser, index) => singleUser?.user_info?.role !== 'master-admin' ? /*#__PURE__*/_react.default.createElement("tr", {
    key: singleUser.id,
    ref: singleUser.id === highlightId ? highlightedRef : null,
    style: {
      background: index % 2 === 0 ? '#fff' : '#fafaf8'
    }
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("input", {
    className: "allCheckboxes",
    type: "checkbox",
    value: singleUser.id,
    checked: !!singleUser.isChecked,
    onChange: event => handleCheckboxChange(event, singleUser.id)
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, index + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, singleUser.username), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, singleUser.email, /*#__PURE__*/_react.default.createElement("span", {
    style: {
      ...S.badge,
      ...(singleUser.email_verified == 'true' ? S.badgeVerified : S.badgeUnverified)
    }
  }, singleUser.email_verified == 'true' ? 'Verified' : 'Not Verified')), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, singleUser.user_info?.profile_image ? singleUser.user_info?.signup_platform == 'manual' ? /*#__PURE__*/_react.default.createElement("img", {
    style: S.avatarImg,
    src: `${process.env.REACT_APP_IMG_URL}/${singleUser.user_info.profile_image}`,
    alt: "Profile"
  }) : /*#__PURE__*/_react.default.createElement("img", {
    style: S.avatarImg,
    src: singleUser.user_info.profile_image,
    alt: ""
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: singleUser.username
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, singleUser?.user_info?.role == 'owner' ? 'Owner' : singleUser?.user_info?.role == 'customer' ? 'Customer' : singleUser?.user_info?.designation), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, singleUser?.user_info?.role === 'owner' ? singleUser.stores?.filter(store => store.status === 'active').map(store => /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    key: store.id,
    to: _routes.ROUTES.getStoreFrontPage(store.slug),
    target: "_blank",
    rel: "noopener noreferrer",
    style: S.storeLink
  }, store.title)) : singleUser?.user_info?.role === 'worker' && singleUser?.worker_store?.store?.status === 'active' ? /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(singleUser.worker_store.store.slug),
    target: "_blank",
    rel: "noopener noreferrer",
    style: S.storeLink
  }, singleUser.worker_store.store.title) : '-'), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, singleUser?.user_info?.role == 'owner' ? singleUser.user_info?.allowed : 0), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: {
      ...S.statusText,
      color: singleUser.account_status === 'active' ? '#27500a' : '#791f1f'
    }
  }, singleUser.account_status)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("select", {
    style: S.select,
    value: ['active', 'deactive', 'suspend'].includes(singleUser.account_status) ? singleUser.account_status : 'active',
    onChange: e => handleStatusChangeStatus(singleUser.id, e.target.value)
  }, ['active', 'deactive', 'suspend', singleUser.email_verified == 'false' && 'verify'].filter(Boolean).map(status => /*#__PURE__*/_react.default.createElement("option", {
    key: status,
    value: status
  }, status.charAt(0).toUpperCase() + status.slice(1))))), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.editBtn,
    onClick: () => handleToggleEditForm(singleUser)
  }, "Edit")), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_DeleteButton.default, {
    id: singleUser.id,
    url: "/deleteTeamMember",
    onStatusChange: handleStatusChange
  }))) : null) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 12,
    style: {
      ...S.td,
      textAlign: 'center',
      color: '#aaa',
      padding: '32px'
    }
  }, "No Users"))))), /*#__PURE__*/_react.default.createElement("div", {
    style: {
      marginTop: '16px'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Pagination, {
    count: pagination.last_page,
    page: pagination.current_page,
    onChange: handlePageChange,
    color: "primary",
    shape: "rounded"
  }))));
}
var _default = exports.default = UsersPage;