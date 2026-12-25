"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _axiosClient = _interopRequireDefault(require("../../../../axios-client"));
var _Layout = _interopRequireDefault(require("../../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../../Loader/Loader"));
var _BackButton = _interopRequireDefault(require("../../../BackButton/BackButton"));
var _reactRouterDom = require("react-router-dom");
var _SnackBarContext = require("../../../../contexts/SnackBarContext");
var _routes = require("../../../../routes");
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
  form: {
    background: '#fff',
    borderRadius: '12px',
    border: '0.5px solid #e0dfd8',
    padding: '24px'
  },
  field: {
    marginBottom: '18px'
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    marginBottom: '6px'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '0.5px solid #e0dfd8',
    fontSize: '13px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    color: '#1a1a2e'
  },
  textarea: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '0.5px solid #e0dfd8',
    fontSize: '13px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    color: '#1a1a2e',
    resize: 'vertical'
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
    padding: '9px 18px',
    borderRadius: '8px',
    background: '#fff',
    color: '#1a1a2e',
    border: '1px solid #1a1a2e',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500
  },
  fileName: {
    fontSize: '12px',
    color: '#888',
    marginLeft: '10px'
  },
  sectionCard: {
    background: '#fafaf8',
    borderRadius: '10px',
    border: '0.5px solid #e0dfd8',
    padding: '18px',
    marginBottom: '16px'
  },
  sectionLabel: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#1a1a2e',
    marginBottom: '12px'
  },
  addSectionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 18px',
    borderRadius: '8px',
    background: '#fff',
    color: '#1a1a2e',
    border: '1px solid #1a1a2e',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500,
    marginBottom: '20px'
  },
  saveBtn: {
    padding: '10px 24px',
    borderRadius: '8px',
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: 500
  },
  actionsRow: {
    display: 'flex',
    gap: '10px',
    marginTop: '8px'
  }
};
function MasterAddEditBlogPage() {
  const navigate = (0, _reactRouterDom.useNavigate)();
  const {
    blogId
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [form, setForm] = (0, _react.useState)({
    id: "",
    title: "",
    category: "",
    tags: "",
    short_description: "",
    sections: [{
      heading: "",
      content: "",
      image: null
    }],
    status: "published"
  });
  const [thumbnail, setThumbnail] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    if (blogId) {
      fetchBlogDetail(blogId);
    }
  }, [blogId]);
  const fetchBlogDetail = async id => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getBlogDetailsById/${id}`);
      setForm({
        id: data.blog.id,
        title: data.blog.title ?? "",
        category: data.blog.category ?? "",
        short_description: data.blog.short_description ?? "",
        status: data.blog.status ?? "",
        sections: JSON.parse(data.blog.sections) ?? "",
        tags: Array.isArray(data.blog.tags) ? data.blog.tags : JSON.parse(data.blog.tags ?? "[]")
      });
      setThumbnail(data.blog.thumbnail ?? null);
    } catch (error) {
      console.log('error fetching blog details ', error);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSectionChange = (index, field, value) => {
    setForm(prev => {
      const updated = [...prev.sections];
      updated[index][field] = value;
      return {
        ...prev,
        sections: updated
      };
    });
  };
  const addSection = () => {
    setForm(prev => ({
      ...prev,
      sections: [...prev.sections, {
        heading: "",
        content: "",
        image: null
      }]
    }));
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const tagsArray = form.tags ? form.tags.length > 1 ? form.tags.split(",").map(tag => tag.trim()).filter(Boolean) : [] : form.tags.map(tag => tag.trim()).filter(Boolean);
    const formData = new FormData();
    formData.append("id", form.id);
    formData.append("title", form.title);
    formData.append("thumbnail", thumbnail);
    formData.append("category", form.category);
    formData.append("tags", JSON.stringify(tagsArray));
    formData.append("short_description", form.short_description);
    formData.append("status", form.status);
    form.sections.forEach((section, index) => {
      formData.append(`sections[${index}][heading]`, section.heading);
      formData.append(`sections[${index}][content]`, section.content);
      if (section.image) {
        formData.append(`sections[${index}][image]`, section.image);
      }
    });
    try {
      await _axiosClient.default.post('/addBlog', formData);
      showSnackbar(`Blog ${blogId ? "updated" : "created"} successfully!`, 'success');
      navigate(_routes.ROUTES.masterAdminBlogs);
    } catch (error) {
      console.error('error adding blog', error);
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, blogId ? 'Edit' : 'Add', " Blog"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.form
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Blog Title"), /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    name: "title",
    value: form.title,
    onChange: handleChange,
    required: true
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Category"), /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    name: "category",
    value: form.category,
    onChange: handleChange,
    required: true
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Tags (comma separated)"), /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    name: "tags",
    value: form.tags ?? "",
    onChange: e => {
      setForm(prev => ({
        ...prev,
        tags: e.target.value
      }));
    }
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Short Description"), /*#__PURE__*/_react.default.createElement("textarea", {
    style: S.textarea,
    rows: 3,
    value: form.short_description,
    onChange: e => setForm(prev => ({
      ...prev,
      short_description: e.target.value
    }))
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Status"), /*#__PURE__*/_react.default.createElement("select", {
    style: S.select,
    name: "status",
    value: form.status,
    onChange: handleChange
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: "draft"
  }, "Draft"), /*#__PURE__*/_react.default.createElement("option", {
    value: "published"
  }, "Published"))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.uploadBtn
  }, "Upload Thumbnail", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    hidden: true,
    accept: "image/*",
    onChange: e => setThumbnail(e.target.files[0])
  })), thumbnail && /*#__PURE__*/_react.default.createElement("span", {
    style: S.fileName
  }, thumbnail.name)), form.sections.map((section, index) => /*#__PURE__*/_react.default.createElement("div", {
    key: index,
    style: S.sectionCard
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.sectionLabel
  }, "Section ", index + 1), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Section Heading"), /*#__PURE__*/_react.default.createElement("input", {
    style: S.input,
    type: "text",
    value: section.heading,
    onChange: e => handleSectionChange(index, "heading", e.target.value)
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.field
  }, /*#__PURE__*/_react.default.createElement("label", {
    style: S.label
  }, "Section Content"), /*#__PURE__*/_react.default.createElement("textarea", {
    style: S.textarea,
    rows: 4,
    value: section.content,
    onChange: e => handleSectionChange(index, "content", e.target.value)
  })), /*#__PURE__*/_react.default.createElement("label", {
    style: S.uploadBtn
  }, "Upload Section Image", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    hidden: true,
    onChange: e => handleSectionChange(index, "image", e.target.files[0])
  })), section.image?.name && /*#__PURE__*/_react.default.createElement("span", {
    style: S.fileName
  }, section.image.name))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.actionsRow
  }, /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    onClick: addSection,
    style: S.addSectionBtn
  }, "+ Add Section"), /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.saveBtn
  }, blogId ? "Update Blog" : "Create Blog"))))));
}
var _default = exports.default = MasterAddEditBlogPage;