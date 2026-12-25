import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import axiosClient from "../../../axios-client";
import SkeletonHome from "../../../components/Loader/SkeletonHome";
import { useSnackbar } from "../../../contexts/SnackBarContext";
import { getRecentlyViewedStoreIds } from "../../../Utils/storeRecentlyViewed";
import useHomeV2Effects from "./useHomeV2Effects";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Categories from "./sections/Categories";
import HowItWorks from "./sections/HowItWorks";
import Featured from "./sections/Featured";
import Offers from "./sections/Offers";
import Stats from "./sections/Stats";
import AppShowcase from "./sections/AppShowcase";
import Testimonials from "./sections/Testimonials";
import Professionals from "./sections/Professionals";
import Pricing from "./sections/Pricing";
import Blogs from "./sections/Blogs";
import Cities from "./sections/Cities";
import Faq from "./sections/Faq";
import Cta from "./sections/Cta";
import "./Home.scss";

function Home() {
  const location = useLocation();
  const rootRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [stores, setStores] = useState({});
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const { showSnackbar } = useSnackbar();

  useHomeV2Effects(rootRef, !loading);

  useEffect(() => {
    document.body.classList.remove("search-page");
  }, [location]);

  useEffect(() => {
    document.body.classList.add("version2");
    return () => document.body.classList.remove("version2");
  }, []);

  useEffect(() => {
    if (location.state?.successMessage) {
      showSnackbar(location.state.successMessage, "success");
    }
  }, [location.state?.successMessage]);

  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.post("/getStoresHome", {
          viewedStoreIds: getRecentlyViewedStoreIds(),
        });
        setStores(data.stores);
        setCategories(data.categories);
        setReviews(data.reviews);
      } catch (err) {
        console.error("error fetching stores ", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);

  return (
    <>
      <Helmet>
        <title>{process.env.REACT_APP_NAME}</title>
        <meta
          name="description"
          content="Find nearby salons and book an appointment from home"
        />
      </Helmet>
      {loading ? (
        <SkeletonHome />
      ) : (
        <div className="version2" ref={rootRef}>
          <div className="hv2-grain-overlay" aria-hidden="true" />
          <Hero categories={categories} />
          <Marquee />
          <Categories categories={categories} />
          <HowItWorks />
          <Featured stores={stores.new} />
          <Offers />
          <Stats />
          <AppShowcase />
          <Testimonials reviews={reviews} />
          <Professionals />
          <Pricing />
          <Blogs />
          <Cities stores={stores.cityStores} />
          <Faq />
          <Cta />
        </div>
      )}
    </>
  );
}

export default Home;
