import React, { useState, useEffect, useMemo } from "react";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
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
      // Carry the intended plan through the professional login page so it
      // can be activated automatically once they're authenticated, instead
      // of dropping them at login with no memory of the click.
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
          <h4 className="sub_heading">Plans</h4>
          <h2 className="heading">Simple, Transparent Pricing</h2>
          <p className="desc">
            Choose the perfect plan to grow your beauty business
          </p>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="pricing-plans">
            {orderedPricings.length > 0 &&
              orderedPricings.map((plan) => (
                <div
                  className={`plan ${plan.is_popular ? "popular" : ""}`}
                  key={plan.id}
                >
                  {plan.is_active !== true && (
                    <div className="coming-soon-overlay">
                      <p>Coming Soon</p>
                    </div>
                  )}
                  {plan.is_popular ? (
                    <div className="badge">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-sparkles w-3.5 h-3.5"
                      >
                        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
                        <path d="M20 3v4"></path>
                        <path d="M22 5h-4"></path>
                        <path d="M4 17v2"></path>
                        <path d="M5 18H3"></path>
                      </svg>
                      <p>most popular</p>
                    </div>
                  ) : null}
                  <div className="plan-header">
                    <h4 className="plan-title">{plan.name}</h4>
                    <p className="plan-desc">{plan.description}</p>
                  </div>
                  <div className={`plan-body ${plan.is_active !== true ? "blur" : ""}`}>
                    <div className="plan-price">
                      <h3 className="price">
                        PKR {parseInt(plan.price).toFixed(0)}/-{" "}
                      </h3>
                      <p className="billing-cycle">
                        {plan.billing_interval == "free"
                          ? "Forever Free"
                          : `Per ${plan.billing_interval.charAt(0).toUpperCase() + plan.billing_interval.slice(1)}`}
                      </p>
                    </div>
                    <hr className="divider" />
                    <div className="plan-features">
                      <ul className="features-list">
                        {plan.features.length > 0 &&
                          plan.features.map((feature, index) => (
                            <li key={index}>
                              <div className="icon">
                                <DoneOutlinedIcon />
                              </div>
                              <p>{feature}</p>
                            </li>
                          ))}
                      </ul>
                    </div>
                    <button onClick={() => handleGetStarted(plan.id)} className="get-started">
                      Get started
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PricingSection;