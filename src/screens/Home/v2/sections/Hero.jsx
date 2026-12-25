import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../routes";
import SearchBar from "../../../../components/SearchBar/SearchBar";
import HeroSearch from "./HeroSearch";

function Hero({ categories = [] }) {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-CA");
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
  const handleSubmit = (event) => {
    event.preventDefault();
    const slug = event.currentTarget.elements.service.value;
    if (slug) navigate(ROUTES.getCategoryPage(slug));
  };
  return (
    <section className="hv2-hero-1">
      <div className="hv2-hero-2" aria-hidden="true" />
      <div className="hv2-hero-3" aria-hidden="true" />
      <div className="hv2-hero-4">
        <div className="hv2-hero-5">
          <div className="hv2-hero-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A46A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z" />
            </svg>
            <span>
              Book beautiful, effortlessly.
            </span>
          </div>
          <h1 className="hv2-font-sans hv2-hero-7">
            {" "}Book your salon appointment in{" "}
            <span className="hv2-hero-8">
              one tap
            </span>
          </h1>
          <p className="hv2-hero-9">
            {" "}Reserve chairs at independent hair ateliers, sunlit facial houses, and quiet restorative spas—with live calendars, transparent pricing, and zero phone tag.{" "}
          </p>
          {/* <form id="hero-search-form" onSubmit={handleSubmit} className="hv2-glass-bar hv2-hero-10" aria-label="Search salons and services">
            <div className="hv2-hero-11">
              <div className="hv2-hero-12">
                <svg className="hv2-hero-13" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                </svg>
                <div className="hv2-hero-14">
                  <label htmlFor="hero-service" className="hv2-hero-15">
                    Service
                  </label>
                  <select id="hero-service" name="service" className="hv2-hero-16">
                    {sortedCategories.map((category) => (
                      <option key={category.id} value={category.slug}>
                        {category.title}
                      </option>
                    ))}
                  </select>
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
                  <input id="hero-location" name="location" type="text" list="city-suggestions" defaultValue="Clifton, Karachi" placeholder="City or area" className="hv2-hero-18" />
                  <datalist id="city-suggestions">
                    <option value="Clifton, Karachi" />
                    <option value="Gulberg, Lahore" />
                    <option value="F-7, Islamabad" />
                    <option value="Downtown, Dubai" />
                    <option value="Marylebone, London" />
                    <option value="Paddington, Sydney" />
                  </datalist>
                </div>
              </div>
              <div className="hv2-hero-19">
                <div className="hv2-hero-14">
                  <label htmlFor="hero-date" className="hv2-hero-15">
                    Date
                  </label>
                  <input id="hero-date" name="date" type="date" min={today} defaultValue={today} className="hv2-hero-20" />
                </div>
              </div>
              <div className="hv2-hero-21">
                <button type="submit" className="hv2-btn-coral hv2-hero-22">
                  <span>
                    Find
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
          <SearchBar /> */}
          <HeroSearch />
          <div className="hv2-hero-25">
            <div className="hv2-hero-26">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=120&amp;q=80" alt="Happy Beauty Hub client portrait" className="hv2-hero-27" width="40" height="40" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&amp;fit=crop&amp;w=120&amp;q=80" alt="Verified Beauty Hub reviewer" className="hv2-hero-27" width="40" height="40" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&amp;fit=crop&amp;w=120&amp;q=80" alt="Grooming salon client" className="hv2-hero-27" width="40" height="40" />
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&amp;fit=crop&amp;w=120&amp;q=80" alt="Spa member portrait" className="hv2-hero-27" width="40" height="40" />
            </div>
            <div>
              <div className="hv2-hero-28">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#C9A46A" stroke="#C9A46A" strokeWidth="1.5" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>
                  Trusted by thousands of happy clients
                </span>
              </div>
              <p className="hv2-hero-29">
                4.9 average rating across 42,000+ verified appointments
              </p>
            </div>
          </div>
        </div>
        <div className="hv2-hero-visual-stage hv2-hero-30" id="hero-visual-stage">
          <div className="hv2-hero-31">
            <div className="hv2-hero-glow-orb hv2-hero-glow-orb-1" aria-hidden="true" />
            <div className="hv2-hero-glow-orb hv2-hero-glow-orb-2" aria-hidden="true" />
            <div className="hv2-hero-glow-orb hv2-hero-glow-orb-3" aria-hidden="true" />
            <div className="hv2-hero-tilt-frame hv2-hero-32" id="hero-tilt-frame">
              <div className="hv2-hero-image-card hv2-hero-33">
                <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Warm sunlit interior of a luxury hair styling studio" className="hv2-hero-slide hv2-is-active" data-service-label="Hair &amp; Styling" />
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Client enjoying a calming luxury facial skincare treatment" className="hv2-hero-slide" data-service-label="Skin &amp; Facials" />
                <img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&amp;fit=crop&amp;w=750&amp;q=80" alt="Minimalist gel manicure service in a boutique nail bar" className="hv2-hero-slide" data-service-label="Nails &amp; Gel" />
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Tranquil spa massage with warm aromatic oils" className="hv2-hero-slide" data-service-label="Spa &amp; Massage" />
                <div className="hv2-hero-34" aria-hidden="true" />
                <div className="hv2-glass-chip hv2-hero-35" aria-live="polite">
                  <span className="hv2-hero-36" aria-hidden="true" />
                  <span id="hero-service-label" className="hv2-hero-service-label hv2-hero-37">
                    Hair &amp; Styling
                  </span>
                  <span className="hv2-hero-38" aria-hidden="true">
                    <span className="hv2-hero-dot hv2-hero-40 hv2-dot-on" />
                    <span className="hv2-hero-dot hv2-hero-40" />
                    <span className="hv2-hero-dot hv2-hero-40" />
                    <span className="hv2-hero-dot hv2-hero-40" />
                  </span>
                </div>
              </div>
            </div>
            <div className="hv2-hero-depth-layer hv2-hero-41" data-depth="18">
              <div className="hv2-glass-chip hv2-animate-float-1 hv2-hero-42">
                <span className="hv2-hero-43" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>
                <div>
                  <p className="hv2-hero-44">
                    Booked just now
                  </p>
                  <p className="hv2-hero-45">
                    Silk Blowout · Maison Aura
                  </p>
                </div>
              </div>
            </div>
            <div className="hv2-hero-depth-layer hv2-hero-46" data-depth="24">
              <div className="hv2-glass-chip hv2-animate-float-2 hv2-hero-47">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#C9A46A" stroke="#C9A46A" strokeWidth="1.5" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="hv2-hero-44">
                  4.9 rating
                </span>
              </div>
            </div>
            <div className="hv2-hero-depth-layer hv2-hero-48" data-depth="14">
              <div className="hv2-glass-chip hv2-animate-float-3 hv2-hero-49">
                <span className="hv2-hero-50" aria-hidden="true">
                  <span className="hv2-hero-51" />
                  <span className="hv2-hero-52" />
                </span>
                <div>
                  <p className="hv2-hero-53">
                    Next slot
                  </p>
                  <p className="hv2-hero-44">
                    Today 4:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
