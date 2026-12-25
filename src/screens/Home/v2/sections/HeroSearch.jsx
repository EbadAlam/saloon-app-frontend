import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Autocomplete, CircularProgress, Popover, Popper, TextField } from "@mui/material";
import axiosClient from "../../../../axios-client";
import { ROUTES } from "../../../../routes";
import { useSnackbar } from "../../../../contexts/SnackBarContext";
import "./HeroSearch.scss";

const CURRENT_LOCATION = "Current Location";

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const hour = i % 12 === 0 ? 12 : i % 12;
  const suffix = i < 12 ? "AM" : "PM";
  return `${hour}:00 ${suffix}`;
});

const TIME_PRESETS = [
  { label: "All Time", start: "", end: "" },
  { label: "Morning", start: "6:00 AM", end: "11:00 AM" },
  { label: "Afternoon", start: "11:00 AM", end: "5:00 PM" },
  { label: "Evening", start: "5:00 PM", end: "11:00 PM" },
];

const capitalize = (str) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

const WidePopper = (props) => (
  <Popper
    {...props}
    style={{ width: "auto", minWidth: 240 }}
    placement="bottom-start"
  />
);

function HeroSearch() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [serviceOptions, setServiceOptions] = useState([]);
  const [locating, setLocating] = useState(false);
  const [timeAnchor, setTimeAnchor] = useState(null);
  const [point, setPoint] = useState(null);
  const { showSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const activePreset = TIME_PRESETS.find(
    (preset) => preset.start === startTime && preset.end === endTime,
  );
  const customTime =
    startTime && endTime
      ? `${startTime} - ${endTime}`.replaceAll(":00 ", "")
      : "Any time";
  const timeLabel = startTime && activePreset ? activePreset.label : customTime;

  useEffect(() => {
    const fetchCombinedCategories = async () => {
      try {
        const { data } = await axiosClient.get("/getCombinedCategories");
        setServiceOptions(data.categories.map(capitalize));
      } catch (err) {
        console.error("Error fetching categories ", err);
      }
    };
    fetchCombinedCategories();
  }, []);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showSnackbar("Geolocation is not supported by your browser.", "warning");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setPoint(coords);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`,
          );
          const data = await res.json();
          setLocation(data.display_name || CURRENT_LOCATION);
        } catch (error) {
          console.error("Error during reverse geocoding:", error);
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        setLocating(false);
        showSnackbar("Failed to get your location. Please allow access.", "warning");
        console.error(err);
      },
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (service) params.append("service", service);
    if (location) params.append("location", location);
    if (startTime && endTime) {
      params.append("startTime", startTime);
      params.append("endTime", endTime);
    }
    if (point) {
        params.append("lat", point.latitude);
        params.append("lng", point.longitude);
    }
    navigate(`${ROUTES.searchPage}?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="hv2-glass-bar hv2-hero-10" aria-label="Search salons and services">
      <div className="hv2-hero-11">
        <div className="hv2-hero-12">
          <svg className="hv2-hero-13" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                </svg>
          <div className="hv2-hero-14">
            <label htmlFor="hero-service" className="hv2-hero-15">
              Service
            </label>
            <Autocomplete
              id="hero-service"
              freeSolo
              disableClearable
              options={serviceOptions}
              inputValue={service}
              onInputChange={(e, value) => setService(value)}
              PopperComponent={WidePopper}
              renderInput={(params) => (
                <TextField {...params} variant="standard" placeholder="Any service" />
              )}
            />
          </div>
        </div>
        <div className="hv2-hero-17">
          <svg className="hv2-hero-13" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
          <div className="hv2-hero-14">
            <label htmlFor="hero-location" className="hv2-hero-15">
              Location
            </label>
            <Autocomplete
              id="hero-location"
              freeSolo
              disableClearable
              options={[CURRENT_LOCATION]}
              filterOptions={(options) => options}
              inputValue={location}
              onInputChange={(e, value, reason) => {
                if (reason === "reset" && value === CURRENT_LOCATION) return;
                if (reason === "input" || reason === "clear") setPoint(null);
                setLocation(value);
              }}
              onChange={(e, value) => {
                if (value === CURRENT_LOCATION) handleUseCurrentLocation();
              }}
              PopperComponent={WidePopper}
              renderInput={(params) => (
                <TextField {...params} variant="standard" placeholder="City or area" />
              )}
            />
          </div>
          {locating && <CircularProgress size={16} />}
        </div>
        <div className="hv2-hero-19">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hv2-hero-13" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          <div className="hv2-hero-14">
            <span className="hv2-hero-15">Time</span>
            <button
              type="button"
              className="hero-time-trigger"
              aria-haspopup="dialog"
              aria-expanded={Boolean(timeAnchor)}
              onClick={(e) => setTimeAnchor(e.currentTarget)}
            >
              {timeLabel}
            </button>
          </div>
        </div>
        <div className="hv2-hero-21">
          <button type="submit" className="hv2-btn-coral hv2-hero-22">
            <span>Find</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
          </button>
        </div>
      </div>
      <Popover
        open={Boolean(timeAnchor)}
        anchorEl={timeAnchor}
        onClose={() => setTimeAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        sx={{ "& .MuiPopover-paper": { marginTop: "12px", borderRadius: "20px" } }}
      >
        <div className="hero-time-panel">
          <div className="hero-time-presets">
            {TIME_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={preset.start === startTime && preset.end === endTime ? "is-selected" : ""}
                onClick={() => {
                  setStartTime(preset.start);
                  setEndTime(preset.end);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <div className="hero-time-range">
            <select aria-label="Start time" value={startTime} onChange={(e) => setStartTime(e.target.value)}>
              <option value="">Start Time</option>
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <select aria-label="End time" value={endTime} onChange={(e) => setEndTime(e.target.value)}>
              <option value="">End Time</option>
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Popover>
    </form>
  );
}

export default HeroSearch;