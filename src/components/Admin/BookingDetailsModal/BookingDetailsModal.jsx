import React from "react";
import {
  Modal, Box, Typography, IconButton, Divider, Grid,
  FormControl, Select, MenuItem, Chip
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "70%",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "12px",
  p: 4,
  maxHeight: "93vh",
  overflowY: "auto",
};

const selectSx = {
  borderRadius: "8px",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#e0dfd8" },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#1a1a2e" },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1a1a2e" },
};

const InfoBox = ({ label, value }) => (
  <Box sx={{ mb: 2 }}>
    <Typography variant="body2" sx={{ color: "#888" }}>{label}</Typography>
    <Typography variant="subtitle1" sx={{ fontWeight: 500, color: "#1a1a2e", bgcolor: "#f9f9f9", border: "0.5px solid #e0dfd8", p: 1.2, borderRadius: "8px" }}>
      {value ?? "-"}
    </Typography>
  </Box>
);

export default function BookingDetailsModal({
  open,
  onClose,
  booking,
  handleStatusChangeStatus,
}) {
  if (!booking) return null;

  const isBundleBooking = !!booking.bundle;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style} className='booking_detail_modal'>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight="600" sx={{ color: "#1a1a2e" }}>
            Booking Details {booking.worker?.username ? `— ${booking.worker?.username}` : ""}
          </Typography>
          <IconButton onClick={onClose} sx={{ color: "#1a1a2e" }}><CloseIcon /></IconButton>
        </Box>
        <Divider sx={{ mb: 3, borderColor: "#f0efe8" }} />

        {/* Service / Bundle Info */}
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Typography variant="subtitle2" fontWeight="600" sx={{ color: "#1a1a2e" }}>
            {isBundleBooking ? "Bundle Information" : "Service Information"}
          </Typography>
          {isBundleBooking && (
            <Chip
              label="Bundle"
              size="small"
              sx={{
                height: "20px",
                fontSize: "10px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.03em",
                bgcolor: "#1a1a2e",
                color: "#fff",
              }}
            />
          )}
        </Box>

        {isBundleBooking ? (
          <>
            <Grid container spacing={2} className='details_box'>
              <Grid item xs={12} md={6}>
                <InfoBox label="Bundle Name" value={booking.bundle?.title} />
              </Grid>
              <Grid item xs={12} md={6}>
                <InfoBox
                  label="Bundle Price"
                  value={`${booking.bundle?.currency ?? ""} ${booking.bundle?.price ?? "-"}`}
                />
              </Grid>
              {booking.bundle?.original_price > booking.bundle?.price && (
                <Grid item xs={12} md={6}>
                  <InfoBox
                    label="Original Price (before bundle discount)"
                    value={`${booking.bundle?.currency ?? ""} ${booking.bundle?.original_price}`}
                  />
                </Grid>
              )}
            </Grid>

            <Typography variant="body2" sx={{ color: "#888", mt: 2, mb: 1 }}>
              Services included in this bundle
            </Typography>
            <Box
              sx={{
                bgcolor: "#f9f9f9",
                border: "0.5px solid #e0dfd8",
                borderRadius: "8px",
                p: 1.5,
              }}
            >
              {booking.bundle?.services?.length > 0 ? (
                booking.bundle.services.map((s) => (
                  <Box
                    key={s.id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                      py: 1,
                      borderBottom: "0.5px solid #e5e3dc",
                      "&:last-of-type": { borderBottom: "none" },
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 500, color: "#1a1a2e" }}>
                      {s.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#888" }}>
                      {s.eta ? `${s.eta} • ` : ""}
                      {s.currency} {s.price}
                    </Typography>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: "#888" }}>
                  No services found for this bundle.
                </Typography>
              )}
            </Box>
          </>
        ) : (
          <Grid container spacing={2} className='details_box'>
            <Grid item xs={12} md={6}>
              <InfoBox label="Service Name" value={booking.service?.title} />
            </Grid>
            <Grid item xs={12} md={6}>
              <InfoBox label="Service Price" value={`${booking.service?.currency} ${booking.service?.price}`} />
            </Grid>
            <Grid item xs={12} md={6}>
              <InfoBox label="Estimated Time" value={booking.service?.eta} />
            </Grid>
            <Grid item xs={12} md={6}>
              <InfoBox label="Gender" value={booking.service?.gender ?? "-"} />
            </Grid>
          </Grid>
        )}

        <Divider sx={{ my: 3, borderColor: "#f0efe8" }} />

        {/* Customer Info */}
        <Typography variant="subtitle2" fontWeight="600" sx={{ color: "#1a1a2e" }} gutterBottom>Customer Information</Typography>
        <Grid container spacing={2} className='details_box'>
          <Grid item xs={12} md={6}>
            <InfoBox label="User" value={booking.user?.username || booking.guest_name || "Guest"} />
          </Grid>
          <Grid item xs={12} md={6}>
            <InfoBox label="Date" value={new Date(booking.booking_date).toLocaleDateString("en-GB")} />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "#f0efe8" }} />

        {/* Worker Info (added) */}
        {!isBundleBooking && (
            <>
        <Typography variant="subtitle2" fontWeight="600" sx={{ color: "#1a1a2e" }} gutterBottom>Worker Information</Typography>
        <Grid container spacing={2} className='details_box'>
          <Grid item xs={12} md={6}>
            <InfoBox label="Worker" value={booking.worker?.username} />
          </Grid>
          <Grid item xs={12} md={6}>
            <InfoBox label="Role" value={booking.worker?.user_info?.designation} />
          </Grid>
          <Grid item xs={12} md={6}>
            <InfoBox label="Email" value={booking.worker?.email} />
          </Grid>
        </Grid>
        <Divider sx={{ my: 3, borderColor: "#f0efe8" }} />
            </>
        )}
        {/* Schedule */}
        <Typography variant="subtitle2" fontWeight="600" sx={{ color: "#1a1a2e" }} gutterBottom>Schedule</Typography>
        <Grid container spacing={2} className='details_box'>
          <Grid item xs={12} md={6}>
            <InfoBox
              label="Start Time"
              value={new Date(`1970-01-01T${booking.booking_time}`).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <InfoBox
              label="End Time"
              value={new Date(`1970-01-01T${booking.booking_time_end}`).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "#f0efe8" }} />

        {/* Status */}
        <Typography variant="subtitle2" fontWeight="600" sx={{ color: "#1a1a2e" }} gutterBottom>Update Status</Typography>
        <FormControl fullWidth>
          <Select
            defaultValue={booking.status}
            onChange={(e) => handleStatusChangeStatus(booking.id, e.target.value)}
            sx={selectSx}
          >
            {["pending", "confirmed", "no show", "cancelled", "completed"].map((status) => (
              <MenuItem key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Modal>
  );
}