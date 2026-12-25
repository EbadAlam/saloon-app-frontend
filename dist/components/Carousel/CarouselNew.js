"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
var _ArrowForward = _interopRequireDefault(require("@mui/icons-material/ArrowForward"));
var _StoreCard = _interopRequireDefault(require("../StoreCard/StoreCard"));
require("./Carousel.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Carousel({
  stores = []
}) {
  const trackRef = (0, _react.useRef)(null);
  const drag = (0, _react.useRef)({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0
  });
  const [edges, setEdges] = (0, _react.useState)({
    start: true,
    end: true
  });
  const [dragging, setDragging] = (0, _react.useState)(false);
  const activeStores = stores.filter(store => store.status === "active" && store.is_active_by_admin == 1);
  const updateEdges = (0, _react.useCallback)(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 1,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
    });
  }, []);
  (0, _react.useEffect)(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [activeStores.length, updateEdges]);
  const scrollByCard = direction => {
    const track = trackRef.current;
    const slide = track.querySelector(".carousel-slide");
    if (!slide) return;
    track.scrollBy({
      left: direction * (slide.offsetWidth + 24),
      behavior: "smooth"
    });
  };
  const handlePointerDown = event => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: trackRef.current.scrollLeft
    };
  };
  const handlePointerMove = event => {
    if (!drag.current.active) return;
    const distance = event.clientX - drag.current.startX;
    if (Math.abs(distance) > 5 && !drag.current.moved) {
      drag.current.moved = true;
      setDragging(true);
    }
    if (drag.current.moved) {
      trackRef.current.scrollLeft = drag.current.scrollLeft - distance;
    }
  };
  const stopDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };
  const handleClickCapture = event => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "carousel store-cards"
  }, !(edges.start && edges.end) && /*#__PURE__*/_react.default.createElement("div", {
    className: "carousel-controls"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "carousel-hint"
  }, "Drag or use arrows"), /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    className: "carousel-arrow",
    "aria-label": "Previous salons",
    disabled: edges.start,
    onClick: () => scrollByCard(-1)
  }, /*#__PURE__*/_react.default.createElement(_ArrowBack.default, null)), /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    className: "carousel-arrow",
    "aria-label": "Next salons",
    disabled: edges.end,
    onClick: () => scrollByCard(1)
  }, /*#__PURE__*/_react.default.createElement(_ArrowForward.default, null))), /*#__PURE__*/_react.default.createElement("div", {
    ref: trackRef,
    className: dragging ? "carousel-track is-dragging" : "carousel-track",
    role: "region",
    "aria-label": "Featured salons",
    tabIndex: 0,
    onScroll: updateEdges,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: stopDrag,
    onPointerLeave: stopDrag,
    onClickCapture: handleClickCapture,
    onDragStart: event => event.preventDefault()
  }, activeStores.map(store => /*#__PURE__*/_react.default.createElement("div", {
    className: "carousel-slide",
    key: store.id ?? store.slug
  }, /*#__PURE__*/_react.default.createElement(_StoreCard.default, {
    storeDetails: store
  })))));
}
var _default = exports.default = Carousel;