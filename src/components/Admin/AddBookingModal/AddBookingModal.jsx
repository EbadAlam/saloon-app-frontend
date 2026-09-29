import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Autocomplete,
  Checkbox,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import axiosClient from "../../../axios-client";

function AddBookingModal({
  open,
  onClose,
  storeId,
  workers = [],
  defaultDate,
  defaultTime,
  onCreated,
}) {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [services, setServices] = useState([]);
  const [bundles, setBundles] = useState([]);
  const [bookingType, setBookingType] = useState("service"); 
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedBundle, setSelectedBundle] = useState(null);
  const [bundleWorkerId, setBundleWorkerId] = useState("");
  const [date, setDate] = useState(defaultDate || "");
  const [time, setTime] = useState("");
  const [customerType, setCustomerType] = useState("guest");
  const [userId, setUserId] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !storeId) return;
    setFetching(true);
    Promise.all([
      axiosClient.get(`/getServices/${storeId}`),
      axiosClient.get(`/getBundles/${storeId}`),
    ])
      .then(([servicesRes, bundlesRes]) => {
        setServices(
          (servicesRes.data.services || []).filter(
            (s) => s.status === "active" && s.is_active_by_admin == 1,
          ),
        );
        setBundles(
          (bundlesRes.data.bundles || []).filter(
            (b) => b.status === "active" && b.is_active_by_admin == 1,
          ),
        );
      })
      .catch((err) => console.error("Failed to load services/bundles:", err))
      .finally(() => setFetching(false));
  }, [open, storeId]);
  useEffect(() => {
    if (open) {
      setDate(defaultDate || "");
      setTime(defaultTime || "");
    }
  }, [open, defaultDate, defaultTime]);
  const toggleService = (service) => {
    setSelectedServices((prev) => {
      const exists = prev.find((s) => s.id === service.id);
      if (exists) return prev.filter((s) => s.id !== service.id);
      return [...prev, { ...service, worker_id: "" }];
    });
  };
  const to12h = (t) => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
  };
  const setServiceWorker = (serviceId, workerId) => {
    setSelectedServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, worker_id: workerId } : s)),
    );
  };

  const resetForm = () => {
    setBookingType("service");
    setSelectedServices([]);
    setSelectedBundle(null);
    setBundleWorkerId("");
    setDate(defaultDate || "");
    setTime("");
    setCustomerType("guest");
    setUserId("");
    setGuestName("");
    setGuestPhone("");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async () => {
    setError("");

    if (!date || !time) {
      setError("Date and time are required.");
      return;
    }
    if (bookingType === "service" && selectedServices.length === 0) {
      setError("Select at least one service.");
      return;
    }
    if (bookingType === "bundle" && !selectedBundle) {
      setError("Select a bundle.");
      return;
    }
    if (customerType === "guest" && (!guestName || !guestPhone)) {
      setError("Guest name and phone are required.");
      return;
    }
    if (customerType === "user" && !userId) {
      setError("Select a user.");
      return;
    }
    if (
      bookingType === "service" &&
      selectedServices.some((s) => !s.worker_id)
    ) {
      setError("Select a worker for each service.");
      return;
    }
    if (bookingType === "bundle" && !bundleWorkerId) {
      setError("Select a worker for the bundle.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        store_id: storeId,
        date,
        time: to12h(time),
        ...(customerType === "user"
          ? { user_id: userId }
          : { guest_name: guestName, guest_phone: guestPhone }),
      };

      if (bookingType === "bundle") {
        payload.bundle_id = selectedBundle.id;
        payload.services = selectedBundle.services.map((s) => ({
          ...s,
          worker_id: bundleWorkerId,
        }));
      } else {
        payload.services = selectedServices;
      }

      const { data } = await axiosClient.post("/admin/addBooking", payload);
      onCreated?.(data);
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Booking</DialogTitle>
      <DialogContent dividers>
        {fetching ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress size={24} />
          </Box>
        ) : (
          <>
            <RadioGroup
              row
              value={bookingType}
              onChange={(e) => setBookingType(e.target.value)}
              sx={{ mb: 2 }}
            >
              <FormControlLabel
                value="service"
                control={<Radio />}
                label="Service(s)"
              />
              <FormControlLabel
                value="bundle"
                control={<Radio />}
                label="Bundle"
              />
            </RadioGroup>

            {bookingType === "service" ? (
              <Box sx={{ mb: 2 }}>
                {services.map((service) => {
                  const selected = selectedServices.find(
                    (s) => s.id === service.id,
                  );
                  return (
                    <Box key={service.id} sx={{ mb: 1 }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={!!selected}
                            onChange={() => toggleService(service)}
                          />
                        }
                        label={`${service.title} (${service.eta})`}
                      />
                      {selected && (
                        <TextField
                          select
                          size="small"
                          label="Worker"
                          value={selected.worker_id}
                          onChange={(e) =>
                            setServiceWorker(service.id, e.target.value)
                          }
                          sx={{ ml: 4, minWidth: 200 }}
                        >
                          {workers.map((w) => (
                            <MenuItem key={w.user?.id} value={w.user?.id}>
                              {w.user?.username}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Box>
                  );
                })}
                {services.length === 0 && (
                  <Typography color="text.secondary" fontSize={13}>
                    No services found for this store.
                  </Typography>
                )}
              </Box>
            ) : (
              <Box sx={{ mb: 2 }}>
                <TextField
                  select
                  fullWidth
                  label="Bundle"
                  value={selectedBundle?.id || ""}
                  onChange={(e) =>
                    setSelectedBundle(
                      bundles.find((b) => b.id === e.target.value),
                    )
                  }
                  margin="normal"
                >
                  {bundles.map((b) => (
                    <MenuItem key={b.id} value={b.id}>
                      {b.title}
                    </MenuItem>
                  ))}
                </TextField>
                {selectedBundle && (
                  <TextField
                    select
                    fullWidth
                    label="Worker"
                    value={bundleWorkerId}
                    onChange={(e) => setBundleWorkerId(e.target.value)}
                    margin="normal"
                  >
                    {workers.map((w) => (
                      <MenuItem key={w.user?.id} value={w.user?.id}>
                        {w.user?.username}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              </Box>
            )}

            <Box display="flex" gap={2}>
              <TextField
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                margin="normal"
              />
            </Box>

            <RadioGroup
              row
              value={customerType}
              onChange={(e) => setCustomerType(e.target.value)}
              sx={{ mt: 2 }}
            >
              <FormControlLabel
                value="guest"
                control={<Radio />}
                label="Walk-in (guest)"
              />
              <FormControlLabel
                value="user"
                control={<Radio />}
                label="Registered user"
              />
            </RadioGroup>

            {customerType === "guest" ? (
              <Box display="flex" gap={2}>
                <TextField
                  label="Guest Name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  fullWidth
                  margin="normal"
                />
                <TextField
                  label="Guest Phone"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  fullWidth
                  margin="normal"
                />
              </Box>
            ) : (
              <TextField
                label="User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                fullWidth
                margin="normal"
                helperText="Swap this for a user search/autocomplete once a user-search endpoint exists."
              />
            )}

            {error && (
              <Typography color="error" fontSize={13} sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading || fetching}
        >
          {loading ? (
            <CircularProgress size={18} />
          ) : (
            "Create Booking (Confirmed)"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddBookingModal;
