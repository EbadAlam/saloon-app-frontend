"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _sweetalert = _interopRequireDefault(require("sweetalert2"));
var _reactRouterDom = require("react-router-dom");
var _NoData = _interopRequireDefault(require("../../NoData/NoData"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Categories() {
  const [loading, setLoading] = (0, _react.useState)(false);
  const [categories, setCategories] = (0, _react.useState)([]);
  const [errors, setErrors] = (0, _react.useState)();
  const [selectAll, setSelectAll] = (0, _react.useState)(false);
  const [selectedOption, setSelectedOption] = (0, _react.useState)('');
  const fetchCategories = () => {
    setLoading(true);
    _axiosClient.default.get('/categories/all').then(data => {
      // console.log(data.data.categories);
      setCategories(data.data.categories);
      setLoading(false);
    }).catch(e => {
      setErrors(e);
      console.error(e);
      setLoading(false);
    });
  };
  (0, _react.useEffect)(() => {
    fetchCategories();
  }, []);
  const categoryDelete = id => {
    _sweetalert.default.fire({
      title: "Do you want to delete the user?",
      showDenyButton: false,
      showCancelButton: true,
      confirmButtonText: "Delete"
    }).then(result => {
      if (result.isConfirmed) {
        setLoading(true);
        // console.log(id, 'CategoryId');
        _axiosClient.default.delete(`/categories/delete/${id}`).then(() => {
          fetchCategories();
          setLoading(false);
        }).catch(e => {
          console.error(e);
          setErrors(e);
          setLoading(false);
        });
        _sweetalert.default.fire("Category Deleted!", "", "success");
      } else if (result.isDenied) {
        _sweetalert.default.fire("Changes are not saved", "", "info");
      }
    });
  };
  const handleSelectAll = event => {
    const isChecked = event.target.checked;
    setSelectAll(isChecked); // Update the checked state for all checkboxes in the tbody
    const updatedCategories = categories.map(category => {
      return {
        ...category,
        isChecked
      };
    });
    setCategories(updatedCategories);
  };
  const handleCheckboxChange = (event, categoryId) => {
    const isChecked = event.target.checked;
    const updatedCategories = categories.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          isChecked
        };
      }
      return category;
    });
    setCategories(updatedCategories);
  };
  const handleOptionChange = event => {
    setSelectedOption(event.target.value);
  };
  const handleApply = () => {
    if (selectedOption === 'delete') {
      _sweetalert.default.fire({
        title: "Are you sure?",
        text: "You want to delete selected categories? This process is not reversible",
        showDenyButton: false,
        showCancelButton: true,
        confirmButtonText: "Delete"
      }).then(result => {
        if (result.isConfirmed) {
          const selectedIds = categories.filter(category => category.isChecked).map(category => category.id);
          setLoading(true);
          _axiosClient.default.post('/categories/bulk-action', {
            action: selectedOption,
            category_ids: selectedIds
          }).then(() => {
            console.log('Bulk action performed successfully');
            setLoading(false);
          }).catch(error => {
            console.error('Error performing bulk action:', error);
            setLoading(false);
          });
          setSelectedOption('');
          fetchCategories();
          _sweetalert.default.fire("Category Deleted!", "", "success");
        } else if (result.isDenied) {
          _sweetalert.default.fire("Changes are not saved", "", "info");
        }
      });
    }
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "row"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "card"
  }, /*#__PURE__*/_react.default.createElement("h5", {
    className: "card-header"
  }, "Categories"), /*#__PURE__*/_react.default.createElement("div", {
    className: "col-lg-2"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "row"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.NavLink, {
    to: "/admin/categories/add",
    className: "btn btn-light ml-3 mt-3"
  }, "Add Category"))), /*#__PURE__*/_react.default.createElement("div", {
    className: "col-lg-6 mt-3"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "row"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "col-lg-6 col-sm-12"
  }, /*#__PURE__*/_react.default.createElement("div", {
    id: "bulkOptionContainer",
    className: "col-xs-4"
  }, /*#__PURE__*/_react.default.createElement("select", {
    className: "form-control",
    name: "bulk_options",
    id: "bulk_options",
    onChange: handleOptionChange
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "Select Options"), /*#__PURE__*/_react.default.createElement("option", {
    value: "delete"
  }, "Delete")))), /*#__PURE__*/_react.default.createElement("div", {
    className: "col-xs-4 col-lg-3"
  }, /*#__PURE__*/_react.default.createElement("input", {
    onClick: handleApply,
    type: "submit",
    name: "submit",
    className: "btn btn-success",
    value: "Apply",
    id: "applyCheckbox"
  })))), /*#__PURE__*/_react.default.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "table-responsive"
  }, /*#__PURE__*/_react.default.createElement("table", {
    className: "table table-striped table-bordered first"
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", null, /*#__PURE__*/_react.default.createElement("input", {
    id: "selectAllBoxes",
    type: "checkbox",
    onChange: handleSelectAll,
    checked: selectAll
  })), /*#__PURE__*/_react.default.createElement("th", null, "S.No"), /*#__PURE__*/_react.default.createElement("th", null, "Title"), /*#__PURE__*/_react.default.createElement("th", null, "Description"), /*#__PURE__*/_react.default.createElement("th", null, "Image"), /*#__PURE__*/_react.default.createElement("th", null, "Edit"), /*#__PURE__*/_react.default.createElement("th", null, "Delete"))), /*#__PURE__*/_react.default.createElement("tbody", null, loading ? /*#__PURE__*/_react.default.createElement(_Loader.default, {
    fullScreen: false
  }) : categories.length > 0 ? categories.map((category, index) => /*#__PURE__*/_react.default.createElement("tr", {
    key: index
  }, /*#__PURE__*/_react.default.createElement("td", null, /*#__PURE__*/_react.default.createElement("input", {
    className: "allCheckboxes",
    type: "checkbox",
    value: category.id,
    checked: category.isChecked,
    onChange: event => handleCheckboxChange(event, category.id)
  })), /*#__PURE__*/_react.default.createElement("td", null, index + 1), /*#__PURE__*/_react.default.createElement("td", null, category.cat_title), /*#__PURE__*/_react.default.createElement("td", null, category.cat_description), /*#__PURE__*/_react.default.createElement("td", null, /*#__PURE__*/_react.default.createElement("img", {
    style: {
      width: '45%'
    },
    src: `${process.env.REACT_APP_LARAVEL_BASE_URL}/${category.cat_image}`,
    alt: category.cat_title
  })), /*#__PURE__*/_react.default.createElement("td", null, /*#__PURE__*/_react.default.createElement(_reactRouterDom.NavLink, {
    className: "btn btn-success",
    to: `/admin/categories/edit/${category.cat_title}`
  }, "Edit")), /*#__PURE__*/_react.default.createElement("td", null, /*#__PURE__*/_react.default.createElement("button", {
    className: "btn btn-danger",
    onClick: () => categoryDelete(category.id)
  }, "Delete")))) : /*#__PURE__*/_react.default.createElement(_NoData.default, {
    content: 'No Categories',
    tag: "p"
  }))))))))));
}
var _default = exports.default = Categories;