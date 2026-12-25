import React, { useState, useEffect, useMemo } from "react";
import "./PricingSection.scss";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes";
import { useSnackbar } from "../../contexts/SnackBarContext";
import { useAuth } from "../../contexts/AuthContext";
import axiosClient from "../../axios-client";
import Loader from "../Loader/Loader";

function PricingSection() {
  const [loading, setLoading] = useState(false);
  const [pricings, setPricings] = useState([]);
  const { showSnackbar } = useSnackbar();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPricings = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.get("/getMembershipPlans");
        setPricings(data.membershipPlans);
      } catch (err) {
        console.log("error fetchings pricings", err);
        showSnackbar("An error occured, please try again later", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchPricings();
  }, []);

  const activatePlan = async (planId) => {
    try {
      const { data } = await axiosClient.post("/activateMembershipPlan", { plan_id: planId });
      showSnackbar(data.message, "success");
    } catch (err) {
      showSnackbar(err.response?.data?.message || "Failed to activate plan", "error");
    }
  };

  const handleGetStarted = (planId) => {
    if (!user || !token) {
      showSnackbar("Please sign in as a professional to activate a plan", "info");
      navigate(ROUTES.ownerLogin, {
        state: {
          redirectTo: ROUTES.adminDashboard,
          activatePlanId: planId,
        },
      });
      return;
    }
    activatePlan(planId);
  };

  const orderedPricings = useMemo(() => {
    if (pricings.length === 0) return pricings;

    const popularIndex = pricings.findIndex((p) => p.is_popular);
    if (popularIndex === -1) return pricings;

    const rest = pricings.filter((p) => !p.is_popular);
    const popular = pricings[popularIndex];
    const middle = Math.floor(rest.length / 2);

    return [...rest.slice(0, middle), popular, ...rest.slice(middle)];
  }, [pricings]);

  return (
    <div className="pricing-section">
      <div className="container">
        <div className="headings">
          <h4 className="sub_heading">Pricing Plans</h4>
          <h2 className="heading">Simple plans for every salon</h2>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="pricing-plans">
            {orderedPricings.map((plan) => {
              const isComingSoon = plan.is_active !== true;
              return (
                <div
                  className={`plan ${plan.is_popular ? "popular" : ""}`}
                  key={plan.id}
                >
                  {isComingSoon && (
                    <div className="coming-soon-overlay">
                      <p>Coming Soon</p>
                    </div>
                  )}
                  {plan.is_popular ? (
                    <span className="badge">Most Popular</span>
                  ) : null}
                  <div className="plan-header">
                    <h4 className="plan-title">{plan.name}</h4>
                  </div>
                  <div className={`plan-body ${isComingSoon ? "blur" : ""}`}>
                    <div className="plan-price">
                      <h3 className="price">
                        PKR {Number(parseInt(plan.price, 10)).toLocaleString("en-PK")}
                      </h3>
                      <p className="billing-cycle">
                        {plan.billing_interval === "free"
                          ? "forever"
                          : `/${plan.billing_interval}`}
                      </p>
                    </div>
                    <p className="plan-desc">{plan.description}</p>
                    <div className="plan-features">
                      <ul className="features-list">
                        {plan.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleGetStarted(plan.id)}
                      className="get-started"
                      disabled={isComingSoon}
                    >
                      Choose {plan.name}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default PricingSection;