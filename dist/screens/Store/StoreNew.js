"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _DummyImage = _interopRequireDefault(require("../../components/DummyImage/DummyImage"));
var _StarRating = _interopRequireDefault(require("../../components/StarRating/StarRating"));
var _AuthContext = require("../../contexts/AuthContext");
var _Address = _interopRequireDefault(require("../../components/Address/Address"));
var _Tab = _interopRequireDefault(require("@mui/material/Tab"));
var _TabContext = _interopRequireDefault(require("@mui/lab/TabContext"));
var _TabList = _interopRequireDefault(require("@mui/lab/TabList"));
var _TabPanel = _interopRequireDefault(require("@mui/lab/TabPanel"));
var _Masonry = _interopRequireDefault(require("@mui/lab/Masonry"));
var _material = require("@mui/material");
var _routes = require("../../routes");
var _storeRecentlyViewed = require("../../Utils/storeRecentlyViewed");
var _reactHelmetAsync = require("react-helmet-async");
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _StarOutlined = _interopRequireDefault(require("@mui/icons-material/StarOutlined"));
var _WhatsApp = _interopRequireDefault(require("@mui/icons-material/WhatsApp"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function StorePage({
  initialData
}) {
  const {
    formatDate,
    user,
    getVisitorId
  } = (0, _AuthContext.useAuth)();
  const [activeTab, setActiveTab] = (0, _react.useState)("photos");
  const {
    slug
  } = (0, _reactRouterDom.useParams)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const [storeDetails, setStoreDetails] = (0, _react.useState)(() => {
    if (initialData) {
      return initialData;
    } else if (typeof window !== "undefined" && window.__INITIAL_DATA__) {
      return window.__INITIAL_DATA__.storeDetails;
    }
    return null;
  });
  const [loading, setLoading] = (0, _react.useState)(!storeDetails);
  const [alertMessage, setAlertMessage] = (0, _react.useState)("");
  const [isFav, setIsFav] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [MapComponents, setMapComponents] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    if (typeof window !== "undefined") {
      Promise.all([Promise.resolve().then(() => _interopRequireWildcard(require("leaflet"))), Promise.resolve().then(() => _interopRequireWildcard(require("react-leaflet"))), Promise.resolve().then(() => _interopRequireWildcard(require("leaflet/dist/leaflet.css")))]).then(([L, ReactLeaflet]) => {
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
        });
        setMapComponents(ReactLeaflet);
      });
    }
  }, []);
  (0, _react.useEffect)(() => {
    if (!storeDetails || slug !== storeDetails.slug) {
      // console.log("details not found");
      const fetchStoreDetails = async () => {
        // console.log("fetching details");

        setLoading(true);
        try {
          const {
            data
          } = await _axiosClient.default.get(`/getStoreBySlug/${slug}`);
          if (data.storeDetails.status !== "active" && user?.user_info?.role !== "master-admin") {
            navigate(_routes.ROUTES.home);
          }
          setStoreDetails(data.storeDetails);
          // console.log("details fetched: ", data.storeDetails);
        } catch (error) {
          console.error("Failed to fetch store details:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchStoreDetails();
    }
  }, [storeDetails, slug]);
  (0, _react.useEffect)(() => {
    if (window.__INITIAL_DATA__) {
      console.log("data from window: ", window.__INITIAL_DATA__);
      console.log("data from state: ", storeDetails);
      delete window.__INITIAL_DATA__;
      console.log("removing data froms windows");
    }
  }, []);
  (0, _react.useEffect)(() => {
    const defaultTab = getDefaultTab(storeDetails);
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [storeDetails]);
  const getDefaultTab = storeDetails => {
    if (storeDetails?.gallery?.length > 0) return "photos";
    if (storeDetails?.services?.length > 0) return "services";
    if (storeDetails?.workers?.length > 0) return "team_members";
    if (storeDetails?.reviews?.length > 0) return "reviews";
    if (storeDetails?.about || storeDetails?.address || storeDetails?.lat && storeDetails?.lng) return "about";
    return false;
  };
  (0, _react.useEffect)(() => {
    if (storeDetails && user && Array.isArray(storeDetails.favourited_by_users)) {
      const isUserFav = storeDetails.favourited_by_users.some(singleFav => singleFav?.id === user?.id);
      setIsFav(isUserFav);
    }
  }, [storeDetails, user]);
  const captureLead = async source => {
    const payload = {
      store_id: storeDetails.id,
      source: source,
      visitor_id: getVisitorId()
    };
    await _axiosClient.default.post('/captureLead', payload);
  };
  const handleWhatsappClick = () => {
    captureLead('whatsapp');
  };
  (0, _react.useEffect)(() => {
    if (storeDetails?.id) {
      (0, _storeRecentlyViewed.saveRecentlyViewedStore)(storeDetails);
      captureLead('store');
    }
  }, [storeDetails]);
  const getTodayTiming = workingHours => {
    if (!Array.isArray(workingHours)) return null;
    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long"
    });
    const todayTiming = workingHours.find(item => item.day.toLowerCase() === today.toLowerCase());
    const timing = todayTiming || workingHours[0];
    if (!timing) return null;
    const {
      start_time_formatted,
      end_time_formatted,
      start_time,
      end_time,
      is_closed
    } = timing;
    const now = new Date();
    const [startHour, startMinute] = start_time.split(":").map(Number);
    const [endHour, endMinute] = end_time.split(":").map(Number);
    const startTime = new Date(now);
    startTime.setHours(startHour, startMinute, 0, 0);
    const endTime = new Date(now);
    endTime.setHours(endHour, endMinute, 0, 0);
    if (endTime <= startTime) {
      endTime.setDate(endTime.getDate() + 1);
    }
    const isWithinTime = now >= startTime && now <= endTime;
    const isActuallyOpen = is_closed === "active" && isWithinTime;
    return /*#__PURE__*/_react.default.createElement("span", null, "Timing ", start_time_formatted, " to ", end_time_formatted, " ", isActuallyOpen ? /*#__PURE__*/_react.default.createElement("strong", {
      style: {
        color: "green"
      }
    }, "Open") : /*#__PURE__*/_react.default.createElement("strong", {
      style: {
        color: "red"
      }
    }, "Closed"));
  };
  const reviews = storeDetails?.reviews?.filter(review => review.status === "active") || [];
  const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
  const averageRatingStore = reviews.length > 0 ? (total / reviews.length).toFixed(1) : "N/A";
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, "success");
    }
  }, [alertMessage]);
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  if (!MapComponents) {
    return /*#__PURE__*/_react.default.createElement("div", {
      style: {
        height: "400px",
        background: "#eee"
      }
    }, "Loading map...");
  }
  const {
    MapContainer,
    TileLayer,
    Marker
  } = MapComponents;
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactHelmetAsync.Helmet, null, /*#__PURE__*/_react.default.createElement("title", null, storeDetails ? `${storeDetails.title} - {process.env.REACT_APP_NAME}` : "{process.env.REACT_APP_NAME}"), /*#__PURE__*/_react.default.createElement("meta", {
    name: "description",
    content: storeDetails ? storeDetails.about : "Discover top salons on {process.env.REACT_APP_NAME}"
  })), loading || !storeDetails ? /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement("div", {
    className: "container",
    style: {
      background: "transparent",
      paddingBlock: "20px"
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "skeleton-title"
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "text",
    width: 300,
    height: 40
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "skeleton-address"
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "text",
    width: 150,
    height: 40
  }), /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "text",
    width: 200,
    height: 40
  }), /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "text",
    width: 150,
    height: 40
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "skeleton-info"
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    width: "100%",
    height: 150
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "skeleton-gallery"
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    width: "100%",
    height: 200
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "skeleton-services"
  }, [1, 2, 3, 4].map(i => /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    key: i,
    variant: "rectangular",
    width: "100%",
    height: 100,
    style: {
      margin: "10px 0"
    }
  }))))) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_detail_new"
  }, storeDetails.whatsapp && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "whatsapp_div"
  }, /*#__PURE__*/_react.default.createElement("div", {
    class: "card-new"
  }, /*#__PURE__*/_react.default.createElement("div", {
    class: "bg"
  }, /*#__PURE__*/_react.default.createElement("a", {
    href: `https://wa.me/${storeDetails.whatsapp}`,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: handleWhatsappClick
  }, /*#__PURE__*/_react.default.createElement(_WhatsApp.default, null))), /*#__PURE__*/_react.default.createElement("div", {
    class: "blob"
  }))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_banner",
    sx: {
      background: `url(${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail})`
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "overlay"
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "banner_content container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_name"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2"
  }, storeDetails.title)), storeDetails.reviews?.length > 0 && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "rating"
  }, /*#__PURE__*/_react.default.createElement(_StarRating.default, {
    rating: averageRatingStore,
    color: "#ffb200",
    size: "medium"
  }), storeDetails.reviews.length > 1 ? `${storeDetails.reviews.length} Reviews` : "1 Review"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "timing"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, getTodayTiming(storeDetails.working_hours))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bookNow_btn"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getBookingPage(storeDetails.slug),
    state: {
      storeDetails: storeDetails
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, null, "Book Now"))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_details"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      width: "100%",
      typography: "body1"
    }
  }, /*#__PURE__*/_react.default.createElement(_TabContext.default, {
    value: activeTab
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      borderBottom: 1,
      borderColor: "divider"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_TabList.default, {
    onChange: handleChange,
    className: "store_tabs_ist"
  }, storeDetails.gallery?.length > 0 && /*#__PURE__*/_react.default.createElement(_Tab.default, {
    label: "Photos",
    value: "photos"
  }), storeDetails.services?.length > 0 && /*#__PURE__*/_react.default.createElement(_Tab.default, {
    label: "Services",
    value: "services"
  }), storeDetails.workers?.length > 0 && /*#__PURE__*/_react.default.createElement(_Tab.default, {
    label: "Team Members",
    value: "team_members"
  }), storeDetails.reviews?.length > 0 && /*#__PURE__*/_react.default.createElement(_Tab.default, {
    label: "Reviews",
    value: "reviews"
  }), (storeDetails.about || storeDetails.address || storeDetails.lat && storeDetails.lng) && /*#__PURE__*/_react.default.createElement(_Tab.default, {
    label: "About",
    value: "about"
  })))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container store_details_sides",
    display: "flex"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      width: "70%"
    },
    className: "store_details_left"
  }, /*#__PURE__*/_react.default.createElement(_TabPanel.default, {
    value: "about",
    keepMounted: true
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_about"
  }, /*#__PURE__*/_react.default.createElement("p", null, storeDetails.about), /*#__PURE__*/_react.default.createElement("div", {
    className: "map"
  }, storeDetails.lat && storeDetails.lng && typeof window !== "undefined" && /*#__PURE__*/_react.default.createElement(MapContainer, {
    center: [storeDetails.lat, storeDetails.lng],
    zoom: 15,
    style: {
      height: 500,
      width: "100%"
    }
  }, /*#__PURE__*/_react.default.createElement(TileLayer, {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  }), /*#__PURE__*/_react.default.createElement(Marker, {
    position: [storeDetails.lat, storeDetails.lng]
  })), /*#__PURE__*/_react.default.createElement(_Address.default, {
    details: storeDetails
  })))), /*#__PURE__*/_react.default.createElement(_TabPanel.default, {
    value: "services",
    keepMounted: true
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_services"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service_title_btn"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3"
  }, "Services"), storeDetails.services?.length > 6 && /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getBookingPage(storeDetails.slug),
    state: {
      storeDetails: storeDetails
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, null, "View All", " ", /*#__PURE__*/_react.default.createElement("span", {
    className: "badge"
  }, storeDetails.services.length)))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "services"
  }, storeDetails.services?.length > 0 && storeDetails.services.slice(0, 6).map((singleSer, index) => /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service",
    key: index
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service_name"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h4"
  }, singleSer.title)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service_price_eta"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h5"
  }, singleSer.price, " ", singleSer.currency), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6"
  }, singleSer.eta)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service_gender"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, singleSer.gender ? `Only for ${singleSer.gender}` : "Available for all")), /*#__PURE__*/_react.default.createElement("hr", {
    className: "divider"
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "service_book"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getBookingPage(storeDetails.slug),
    state: {
      storeDetails: storeDetails,
      service: singleSer
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, null, "Book Now")))))))), /*#__PURE__*/_react.default.createElement(_TabPanel.default, {
    value: "team_members",
    keepMounted: true
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "store_team"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "teamMember_title"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3"
  }, "Team Members")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "team_members_cards"
  }, storeDetails.workers?.length > 0 && storeDetails.workers.filter(singleWorker => singleWorker.user?.account_status === "active").map((singleWorker, index) => {
    const reviews = singleWorker?.user?.reviews_received || [];
    const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
    const averageRating = reviews.length > 0 ? (total / reviews.length).toFixed(1) : "";
    return /*#__PURE__*/_react.default.createElement("div", {
      class: "flip-card",
      key: index
    }, /*#__PURE__*/_react.default.createElement("div", {
      class: "flip-card-inner"
    }, /*#__PURE__*/_react.default.createElement("div", {
      class: "flip-card-front"
    }, singleWorker.user.user_info.profile_image ? /*#__PURE__*/_react.default.createElement("img", {
      src: `${process.env.REACT_APP_IMG_URL}${singleWorker.user.user_info.profile_image}`,
      alt: ""
    }) : /*#__PURE__*/_react.default.createElement("div", {
      className: "dummy_img"
    }, singleWorker.user.username?.charAt(0) || "?")), /*#__PURE__*/_react.default.createElement("div", {
      class: "flip-card-back"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "member_name"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1"
    }, singleWorker.user.username)), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "member_desig"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1"
    }, singleWorker.user.user_info.designation)), averageRating && /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "member_rating"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1"
    }, averageRating, " ", /*#__PURE__*/_react.default.createElement(_StarOutlined.default, null))))));
  })))), /*#__PURE__*/_react.default.createElement(_TabPanel.default, {
    value: "reviews",
    keepMounted: true
  }, storeDetails?.reviews && storeDetails?.reviews?.length > 0 && /*#__PURE__*/_react.default.createElement("div", {
    className: "reviews-div"
  }, /*#__PURE__*/_react.default.createElement("h2", null, "Our Happy Customers"), /*#__PURE__*/_react.default.createElement("div", {
    className: "reviews mt-3"
  }, storeDetails.reviews?.slice(0, 9).filter(review => review.status === "active").map(singleReview => /*#__PURE__*/_react.default.createElement("div", {
    className: "review",
    key: singleReview?.id
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "user_info"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "user_img"
  }, singleReview.reviewer.user_info && singleReview.reviewer.user_info.profile_image ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${singleReview.reviewer.user_info.profile_image}`,
    alt: ""
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: singleReview.reviewer.username
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "user-name-time"
  }, /*#__PURE__*/_react.default.createElement("p", {
    className: "username"
  }, /*#__PURE__*/_react.default.createElement("b", null, singleReview.reviewer.username)), /*#__PURE__*/_react.default.createElement("p", {
    className: "time"
  }, formatDate(singleReview.reviewed_at)))), /*#__PURE__*/_react.default.createElement("div", {
    className: "rating"
  }, /*#__PURE__*/_react.default.createElement(_StarRating.default, {
    rating: singleReview.rating,
    color: "#7b7bfa"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "review-text"
  }, /*#__PURE__*/_react.default.createElement("p", null, singleReview.review))))), storeDetails.reviews?.length > 9 && /*#__PURE__*/_react.default.createElement("div", {
    className: "see_all_reviews_btn_div mt-3"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAllReviewPage(storeDetails.slug),
    state: {
      storeDetails: storeDetails
    }
  }, "See more...")))), /*#__PURE__*/_react.default.createElement(_TabPanel.default, {
    value: "photos",
    keepMounted: true
  }, /*#__PURE__*/_react.default.createElement(_Masonry.default, {
    columns: {
      xs: 2,
      md: 3
    },
    spacing: 2
  }, storeDetails.gallery?.map((item, index) => /*#__PURE__*/_react.default.createElement("div", {
    key: index
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${item.image}`,
    alt: storeDetails.title,
    style: {
      borderBottomLeftRadius: 4,
      borderBottomRightRadius: 4,
      display: "block",
      width: "100%"
    }
  })))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      width: "30%"
    },
    className: "store_details_right"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "right_side",
    style: {
      width: "100%",
      padding: "0px",
      marginTop: "25px"
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "opening-hours"
  }, /*#__PURE__*/_react.default.createElement("h2", null, "Working Hours"), /*#__PURE__*/_react.default.createElement("ul", {
    style: {
      width: "100%"
    }
  }, storeDetails?.working_hours && storeDetails?.working_hours?.length > 0 && storeDetails.working_hours.map(singleHour => /*#__PURE__*/_react.default.createElement("li", {
    key: singleHour.id
  }, /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "15",
    height: "16",
    viewBox: "0 0 15 16",
    fill: "none"
  }, /*#__PURE__*/_react.default.createElement("circle", {
    cx: "7.5",
    cy: "8",
    r: "7.5",
    fill: "#D8A7B1"
  })), /*#__PURE__*/_react.default.createElement("p", null, singleHour.day)), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("p", null, singleHour.start_time_formatted, " -", " ", singleHour.end_time_formatted, " ", singleHour.is_closed !== "active" ? /*#__PURE__*/_react.default.createElement("strong", {
    style: {
      color: "red"
    }
  }, "Closed") : ""))))))))))))));
}
var _default = exports.default = StorePage;