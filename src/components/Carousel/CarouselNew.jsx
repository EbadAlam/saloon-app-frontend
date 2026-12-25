import React, { useCallback, useEffect, useRef, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StoreCard from "../StoreCard/StoreCard";
import "./Carousel.scss";

function Carousel({ stores = [] }) {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });
  const [edges, setEdges] = useState({ start: true, end: true });
  const [dragging, setDragging] = useState(false);
  const activeStores = stores.filter(
    (store) => store.status === "active" && store.is_active_by_admin == 1,
  );

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 1,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [activeStores.length, updateEdges]);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    const slide = track.querySelector(".carousel-slide");
    if (!slide) return;
    track.scrollBy({
      left: direction * (slide.offsetWidth + 24),
      behavior: "smooth",
    });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: trackRef.current.scrollLeft,
    };
  };

  const handlePointerMove = (event) => {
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

  const handleClickCapture = (event) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <div className="carousel store-cards">
      {!(edges.start && edges.end) && (
        <div className="carousel-controls">
          <span className="carousel-hint">Drag or use arrows</span>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous salons"
            disabled={edges.start}
            onClick={() => scrollByCard(-1)}
          >
            <ArrowBackIcon />
          </button>
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next salons"
            disabled={edges.end}
            onClick={() => scrollByCard(1)}
          >
            <ArrowForwardIcon />
          </button>
        </div>
      )}
      <div
        ref={trackRef}
        className={dragging ? "carousel-track is-dragging" : "carousel-track"}
        role="region"
        aria-label="Featured salons"
        tabIndex={0}
        onScroll={updateEdges}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {activeStores.map((store) => (
          <div className="carousel-slide" key={store.id ?? store.slug}>
            <StoreCard storeDetails={store} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Carousel;