"""
app.py
------
Main entry point for the AIR INDIA Airline Performance & Business Intelligence
Dashboard built with Python, Streamlit, Pandas, NumPy, Plotly, and custom CSS.

Run in VS Code terminal:
    streamlit run app.py
"""

from pathlib import Path
import streamlit as st

from data_generator import (
    compute_kpis,
    filter_datasets,
    format_inr_crores,
    generate_airline_dataset,
)
from pages_views import (
    render_customer_page,
    render_delays_page,
    render_overview_page,
    render_revenue_traffic_page,
    render_routes_fleet_page,
)
from styles import get_custom_css, image_to_base64

# 1. Configure Streamlit page settings
st.set_page_config(
    page_title="AIR INDIA — Airline Performance & Business Intelligence",
    page_icon="✈",
    layout="wide",
    initial_sidebar_state="expanded",
)

# 2. Inject custom Air India Red & White glassmorphism CSS
st.markdown(get_custom_css(), unsafe_allow_html=True)

ASSETS_DIR = Path(__file__).parent / "assets"


# 3. Cache simulated dataset generation so filtering stays instant
@st.cache_data
def load_data():
    return generate_airline_dataset(seed=42)


flights_raw, delays_raw, sat_raw = load_data()


# 4. Sidebar branding, navigation, and global filters
with st.sidebar:
    st.markdown(
        """
        <div class="sidebar-brand">
            <p class="sidebar-brand-title">AIR INDIA</p>
            <div class="sidebar-brand-sub">Executive Analytics · Simulated Data</div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    page = st.radio(
        "Dashboard View",
        [
            "Executive Overview",
            "Revenue & Traffic",
            "Routes & Fleet",
            "Delays & OTP",
            "Customer Experience",
        ],
        index=0,
    )

    st.markdown("---")
    st.markdown("**Global Filters**")

    all_years = sorted(flights_raw["year"].unique().tolist())
    all_regions = sorted(flights_raw["region"].unique().tolist())
    all_cabins = ["Economy", "Premium Economy", "Business", "First Class"]
    all_aircraft = sorted(flights_raw["aircraft"].unique().tolist())

    # Initialize default session state once so Reset works reliably
    if "filter_years" not in st.session_state:
        st.session_state["filter_years"] = all_years
    if "filter_route_type" not in st.session_state:
        st.session_state["filter_route_type"] = "All"
    if "filter_regions" not in st.session_state:
        st.session_state["filter_regions"] = all_regions
    if "filter_cabins" not in st.session_state:
        st.session_state["filter_cabins"] = all_cabins
    if "filter_aircraft" not in st.session_state:
        st.session_state["filter_aircraft"] = all_aircraft

    selected_years = st.multiselect("Year", all_years, key="filter_years")
    route_type = st.selectbox("Route Type", ["All", "Domestic", "International"], key="filter_route_type")
    selected_regions = st.multiselect("Region", all_regions, key="filter_regions")
    selected_cabins = st.multiselect("Cabin Class", all_cabins, key="filter_cabins")
    selected_aircraft = st.multiselect("Aircraft Type", all_aircraft, key="filter_aircraft")

    st.markdown("---")
    if st.button("Reset All Filters", use_container_width=True):
        st.session_state["filter_years"] = all_years
        st.session_state["filter_route_type"] = "All"
        st.session_state["filter_regions"] = all_regions
        st.session_state["filter_cabins"] = all_cabins
        st.session_state["filter_aircraft"] = all_aircraft
        st.rerun()


# 5. Apply filters dynamically across all datasets
flights_df, delays_df, sat_df = filter_datasets(
    flights_raw,
    delays_raw,
    sat_raw,
    years=selected_years,
    route_type=route_type,
    regions=selected_regions,
    cabins=selected_cabins,
    aircraft_types=selected_aircraft,
)

# 6. Hero banner with realistic aircraft photography
hero_b64 = image_to_base64(ASSETS_DIR / "air_india_hero_aircraft.jpg")
hero_img_tag = f'<img src="{hero_b64}" class="ai-hero-bg" alt="Air India widebody aircraft" />' if hero_b64 else ""
year_label = " · ".join(str(y) for y in selected_years) if selected_years else "No year selected"

st.markdown(
    f"""
    <div class="ai-hero">
        {hero_img_tag}
        <div class="ai-hero-scrim"></div>
        <div class="ai-hero-content">
            <h1 class="ai-hero-title">AIR INDIA</h1>
            <p class="ai-hero-subtitle">Airline Performance &amp; Business Intelligence</p>
            <div class="ai-hero-meta">{page} &nbsp;·&nbsp; {route_type} Network &nbsp;·&nbsp; {year_label} &nbsp;·&nbsp; Simulated Dataset</div>
        </div>
    </div>
    """,
    unsafe_allow_html=True,
)

# 7. Handle empty filter selection gracefully
if flights_df.empty:
    st.warning("No flight records match your current filter selection. Adjust the sidebar filters or select at least one value per category.")
    st.stop()

# 8. Render the 6 Executive KPI Cards
kpis = compute_kpis(flights_df)
kpi_items = [
    ("Total Flights", f"{kpis['total_flights']:,}", "Scheduled departures"),
    ("Total Passengers", f"{kpis['total_passengers'] / 1e6:.2f}M", f"Load factor {kpis['load_factor_pct']:.1f}%"),
    ("Total Revenue", format_inr_crores(kpis["total_revenue_cr"]), "Gross ticket revenue"),
    ("Average Ticket Price", f"₹{kpis['avg_ticket_price']:,.0f}", "Weighted per passenger"),
    ("On-Time Performance", f"{kpis['otp_pct']:.1f}%", "Arrivals within 15 min"),
    ("Customer Satisfaction", f"{kpis['csat_score']:.2f} / 5", "Weighted guest rating"),
]

kpi_cols = st.columns(6, gap="small")
for col, (label, value, note) in zip(kpi_cols, kpi_items):
    with col:
        st.markdown(
            f"""
            <div class="kpi-card">
                <div class="kpi-label">{label}</div>
                <div class="kpi-value">{value}</div>
                <div class="kpi-accent"></div>
                <div class="kpi-note">{note}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )

st.markdown("<div style='height: 1.25rem;'></div>", unsafe_allow_html=True)

# 9. Render the active dashboard page
if page == "Executive Overview":
    render_overview_page(flights_df, delays_df, sat_df)
elif page == "Revenue & Traffic":
    render_revenue_traffic_page(flights_df)
elif page == "Routes & Fleet":
    render_routes_fleet_page(flights_df, ASSETS_DIR)
elif page == "Delays & OTP":
    render_delays_page(flights_df, delays_df)
elif page == "Customer Experience":
    render_customer_page(flights_df, sat_df)

# 10. Export filtered data & footer notice
st.markdown("<div style='height: 0.75rem;'></div>", unsafe_allow_html=True)
exp_col1, exp_col2 = st.columns([3, 1])
with exp_col2:
    csv_bytes = flights_df.to_csv(index=False).encode("utf-8")
    st.download_button(
        label="Export Filtered CSV",
        data=csv_bytes,
        file_name="air_india_filtered_analytics.csv",
        mime="text/csv",
        use_container_width=True,
    )

st.markdown(
    """
    <div class="sim-notice">
        Simulated demonstration data generated deterministically with NumPy &amp; Pandas · Built with Python, Streamlit &amp; Plotly
    </div>
    """,
    unsafe_allow_html=True,
)
