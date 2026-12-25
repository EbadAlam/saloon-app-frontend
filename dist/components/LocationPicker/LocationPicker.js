"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const LocationPicker = ({
  onChange,
  initialPosition = ""
}) => {
  const [position, setPosition] = (0, _react.useState)(null);
  const [address, setAddress] = (0, _react.useState)("");
  const [MapComponents, setMapComponents] = (0, _react.useState)(null);
  const [leafletLib, setLeafletLib] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    if (initialPosition) {
      setPosition(initialPosition);
    }
  }, [initialPosition]);
  (0, _react.useEffect)(() => {
    if (typeof window !== "undefined") {
      Promise.all([Promise.resolve().then(() => _interopRequireWildcard(require("leaflet"))), Promise.resolve().then(() => _interopRequireWildcard(require("react-leaflet")))]).then(([Leaflet, ReactLeaflet]) => {
        delete Leaflet.Icon.Default.prototype._getIconUrl;
        Leaflet.Icon.Default.mergeOptions({
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
        });
        setLeafletLib(Leaflet);
        setMapComponents(ReactLeaflet);
      });
    }
  }, []);
  const handleConfirm = async () => {
    if (position) {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${position?.lat}&lon=${position?.lng}`);
        const data = await res.json();
        const addr = data?.display_name || "";
        setAddress(addr);
        onChange({
          lat: position?.lat,
          lng: position?.lng,
          address: addr
        });
      } catch (error) {
        console.error("Failed to fetch address:", error);
        onChange({
          lat: position.lat,
          lng: position.lng,
          address: ""
        });
      }
    }
  };
  const handleAddressChange = async e => {
    const newAddress = e.target.value;
    setAddress(newAddress);
    if (newAddress.length > 3) {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(newAddress)}`);
        const results = await res.json();
        if (results && results[0]) {
          const {
            lat,
            lon
          } = results[0];
          const newPos = {
            lat: parseFloat(lat),
            lng: parseFloat(lon)
          };
          setPosition(newPos);
          onChange({
            ...newPos,
            address: newAddress
          });
        }
      } catch (error) {
        console.error("Failed to search address:", error);
      }
    }
  };
  if (!MapComponents || !leafletLib) {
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
    Marker,
    useMap,
    useMapEvents
  } = MapComponents;
  function RecenterMap({
    position
  }) {
    const map = useMap();
    (0, _react.useEffect)(() => {
      if (position) {
        map.setView([position?.lat, position.lng], map.getZoom());
      }
    }, [position, map]);
    return null;
  }
  const LocationMarker = ({
    position,
    setPosition
  }) => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
      }
    });
    return position ? /*#__PURE__*/_react.default.createElement(Marker, {
      position: [position?.lat, position?.lng]
    }) : null;
  };
  return /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Search Address",
    value: address,
    onChange: handleAddressChange,
    margin: "normal"
  }), /*#__PURE__*/_react.default.createElement(_react.Suspense, {
    fallback: /*#__PURE__*/_react.default.createElement("div", null, "Loading map...")
  }, /*#__PURE__*/_react.default.createElement(MapContainer, {
    center: [position?.lat || 24.8607, position?.lng || 67.0011],
    zoom: 13,
    style: {
      height: "400px",
      width: "100%"
    }
  }, /*#__PURE__*/_react.default.createElement(TileLayer, {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  }), /*#__PURE__*/_react.default.createElement(LocationMarker, {
    position: position,
    setPosition: setPosition
  }), /*#__PURE__*/_react.default.createElement(RecenterMap, {
    position: position
  }))), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    sx: {
      mt: 2
    },
    onClick: handleConfirm,
    disabled: !position
  }, "Confirm Location"));
};
var _default = exports.default = LocationPicker;