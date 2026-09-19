import React from "react";
import { Skeleton } from "@mui/material";

function SkeletonHome() {
  return (
    <div className="container skeleton-home">
      {/* Navbar */}
      {/* <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 0",
        }}
      >
        <Skeleton variant="rounded" width={140} height={32} />
        <div style={{ display: "flex", gap: "28px" }}>
          <Skeleton variant="text" width={60} height={24} />
          <Skeleton variant="text" width={60} height={24} />
          <Skeleton variant="text" width={90} height={24} />
          <Skeleton variant="text" width={60} height={24} />
          <Skeleton variant="text" width={80} height={24} />
        </div>
        <Skeleton variant="circular" width={40} height={40} />
      </div> */}

      {/* Hero */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "40px",
          marginTop: "30px",
        }}
      >
        <div style={{ width: "45%" }}>
          <Skeleton variant="rounded" width={220} height={28} style={{ marginBottom: "20px" }} />
          <Skeleton variant="text" width="90%" height={50} />
          <Skeleton variant="text" width="70%" height={50} style={{ marginBottom: "20px" }} />
          <Skeleton variant="text" width="100%" height={20} />
          <Skeleton variant="text" width="80%" height={20} style={{ marginBottom: "25px" }} />
          <div style={{ display: "flex", gap: "16px", marginBottom: "35px" }}>
            <Skeleton variant="rounded" width={140} height={48} />
            <Skeleton variant="rounded" width={170} height={48} />
          </div>
          <div style={{ display: "flex", gap: "40px" }}>
            <Skeleton variant="text" width={80} height={50} />
            <Skeleton variant="text" width={80} height={50} />
            <Skeleton variant="text" width={80} height={50} />
          </div>
        </div>
        <Skeleton variant="rounded" width="50%" height={380} />
      </div>

      {/* Browse categories */}
      <div style={{ marginTop: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "30px" }}>
          <Skeleton variant="text" width={80} height={18} />
          <Skeleton variant="text" width={280} height={40} />
          <Skeleton variant="text" width={320} height={20} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width="15%" height={160} />
          ))}
        </div>
      </div>

      {/* Featured professionals */}
      <div style={{ marginTop: "80px" }}>
        <div style={{ marginBottom: "30px" }}>
          <Skeleton variant="text" width={100} height={16} />
          <Skeleton variant="text" width={300} height={40} />
          <Skeleton variant="text" width={280} height={20} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ width: "23%" }}>
              <Skeleton variant="rounded" width="100%" height={180} />
              <Skeleton variant="text" width="70%" height={28} style={{ marginTop: "10px" }} />
              <Skeleton variant="text" width="90%" height={18} />
              <Skeleton variant="text" width="40%" height={18} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
                <Skeleton variant="text" width="40%" height={30} />
                <Skeleton variant="rounded" width="35%" height={36} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div
        style={{
          marginTop: "80px",
          padding: "60px 40px",
          borderRadius: "12px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "40px" }}>
          <Skeleton variant="text" width={100} height={16} />
          <Skeleton variant="text" width={260} height={40} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "25%" }}>
              <Skeleton variant="rounded" width={64} height={64} style={{ marginBottom: "16px" }} />
              <Skeleton variant="text" width="60%" height={26} />
              <Skeleton variant="text" width="90%" height={18} />
              <Skeleton variant="text" width="70%" height={18} />
            </div>
          ))}
        </div>
      </div>

      {/* Why choose our platform */}
      <div style={{ marginTop: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "30px" }}>
          <Skeleton variant="text" width={100} height={16} />
          <Skeleton variant="text" width={300} height={40} />
          <Skeleton variant="text" width={340} height={20} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", marginBottom: "20px" }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width="32%" height={140} />
          ))}
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width="32%" height={140} />
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ marginTop: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "30px" }}>
          <Skeleton variant="text" width={100} height={16} />
          <Skeleton variant="text" width={260} height={40} />
          <Skeleton variant="text" width={320} height={20} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ width: "32%" }}>
              <Skeleton variant="rounded" width="100%" height={190} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "20px" }}>
          <Skeleton variant="circular" width={8} height={8} />
          <Skeleton variant="circular" width={8} height={8} />
          <Skeleton variant="circular" width={8} height={8} />
          <Skeleton variant="circular" width={8} height={8} />
        </div>
      </div>

      {/* Grow your business banner */}
      <div
        style={{
          marginTop: "80px",
          padding: "50px 40px",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "space-between",
          gap: "40px",
        }}
      >
        <div style={{ width: "40%" }}>
          <Skeleton variant="rounded" width={160} height={26} style={{ marginBottom: "16px" }} />
          <Skeleton variant="text" width="90%" height={40} />
          <Skeleton variant="text" width="60%" height={40} style={{ marginBottom: "16px" }} />
          <Skeleton variant="text" width="100%" height={18} />
          <Skeleton variant="text" width="80%" height={18} style={{ marginBottom: "20px" }} />
          <div style={{ display: "flex", gap: "30px", marginBottom: "20px" }}>
            <Skeleton variant="text" width={80} height={40} />
            <Skeleton variant="text" width={100} height={40} />
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            <Skeleton variant="rounded" width={160} height={44} />
            <Skeleton variant="rounded" width={120} height={44} />
          </div>
        </div>
        <div style={{ width: "50%", display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width="47%" height={110} />
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ marginTop: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "30px" }}>
          <Skeleton variant="text" width={60} height={16} />
          <Skeleton variant="text" width={320} height={40} />
          <Skeleton variant="text" width={300} height={20} />
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" width="24%" height={300} />
          ))}
        </div>
      </div>

      {/* CTA banner */}
      <div style={{ marginTop: "80px" }}>
        <Skeleton variant="rounded" width="100%" height={220} />
      </div>

      {/* Footer */}
      <div style={{ marginTop: "80px", display: "flex", justifyContent: "space-between", gap: "20px" }}>
        <Skeleton variant="rounded" width="15%" height={140} />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} style={{ width: "15%" }}>
            <Skeleton variant="text" width="80%" height={22} />
            <Skeleton variant="text" width="90%" height={18} />
            <Skeleton variant="text" width="70%" height={18} />
            <Skeleton variant="text" width="85%" height={18} />
          </div>
        ))}
      </div>
      <div style={{ margin: "40px 0", textAlign: "center" }}>
        <Skeleton variant="text" width={200} height={16} style={{ margin: "0 auto" }} />
      </div>
    </div>
  );
}

export default SkeletonHome;