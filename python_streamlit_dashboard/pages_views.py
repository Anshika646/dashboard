"""
pages_views.py
--------------
Dedicated executive pages for the Air India Streamlit Dashboard.
Each page is a clean, beginner-friendly function that renders glassmorphic
chart panels and interactive Plotly visualizations.
"""

from pathlib import Path
import pandas as pd
import streamlit as st

import charts
from styles import image_to_base64


def _panel_header(title: str, subtitle: str) -> None:
    """Render a clean glassmorphic section heading above a Plotly chart."""
    st.markdown(
        f"""
        <div style="margin-bottom: 0.25rem;">
            <div class="panel-title">{title}</div>
            <div class="panel-subtitle">{subtitle}</div>
        </div>
        """,
        unsafe_allow_html=True,
    )


def render_overview_page(
    flights_df: pd.DataFrame,
    delays_df: pd.DataFrame,
    sat_df: pd.DataFrame,
) -> None:
    """Page 1: Executive Overview combining the core airline intelligence views."""
    c1, c2 = st.columns([1.35, 1], gap="large")
    with c1:
        _panel_header("Monthly Revenue Trend", "Total passenger revenue in ₹ Crores across selected years")
        st.plotly_chart(charts.chart_monthly_revenue(flights_df), use_container_width=True)
    with c2:
        _panel_header("Passenger Class Distribution", "Share of total passengers by cabin class")
        st.plotly_chart(charts.chart_cabin_distribution(flights_df), use_container_width=True)

    c3, c4 = st.columns([1, 1], gap="large")
    with c3:
        _panel_header("Passenger Traffic Trends", "Domestic vs International monthly passenger volume")
        st.plotly_chart(charts.chart_passenger_traffic(flights_df), use_container_width=True)
    with c4:
        _panel_header("Top Flight Routes", "Highest revenue routes ranked in ₹ Crores")
        st.plotly_chart(charts.chart_top_routes(flights_df, top_n=8), use_container_width=True)

    c5, c6 = st.columns([1, 1], gap="large")
    with c5:
        _panel_header("Flight Delay Analysis", "Delayed departures grouped by primary root cause")
        st.plotly_chart(charts.chart_delay_analysis(delays_df), use_container_width=True)
    with c6:
        _panel_header("Customer Satisfaction", "Guest feedback score across service touchpoints")
        st.plotly_chart(charts.chart_customer_satisfaction(sat_df), use_container_width=True)


def render_revenue_traffic_page(flights_df: pd.DataFrame) -> None:
    """Page 2: Revenue & Traffic deep-dive."""
    _panel_header("Monthly Revenue Trend", "Seasonal performance in ₹ Crores — Red indicates latest selected year")
    st.plotly_chart(charts.chart_monthly_revenue(flights_df), use_container_width=True)

    col_left, col_right = st.columns([1.2, 1], gap="large")
    with col_left:
        _panel_header("Passenger Traffic Trends", "Stacked Domestic and International volume by month")
        st.plotly_chart(charts.chart_passenger_traffic(flights_df), use_container_width=True)
    with col_right:
        _panel_header("Revenue by Cabin Class", "Commercial contribution per cabin tier")
        summary = (
            flights_df.groupby("cabin_class", as_index=False)
            .agg(
                passengers=("passengers", "sum"),
                revenue_cr=("revenue_inr", lambda s: s.sum() / 1e7),
                avg_fare=("avg_ticket_price", "mean"),
                csat=("csat_score", "mean"),
            )
            .sort_values("revenue_cr", ascending=False)
        )
        summary.columns = ["Cabin Class", "Passengers", "Revenue (₹ Cr)", "Avg Fare (₹)", "CSAT (/5)"]
        st.dataframe(summary, use_container_width=True, hide_index=True)


def render_routes_fleet_page(flights_df: pd.DataFrame, assets_dir: Path) -> None:
    """Page 3: Top Flight Routes & Aircraft Performance."""
    col1, col2 = st.columns([1.1, 1], gap="large")
    with col1:
        _panel_header("Top Flight Routes", "Revenue ranking across domestic and global hubs")
        st.plotly_chart(charts.chart_top_routes(flights_df, top_n=10), use_container_width=True)
    with col2:
        _panel_header("Aircraft Performance", "On-Time Performance (%) vs Load Factor (%) — bubble size = flights")
        st.plotly_chart(charts.chart_aircraft_performance(flights_df), use_container_width=True)

    wing_b64 = image_to_base64(assets_dir / "air_india_fleet_wing.jpg")
    col_img, col_table = st.columns([0.85, 1.4], gap="large")
    with col_img:
        if wing_b64:
            st.markdown(
                f"""
                <div style="border-radius:16px; overflow:hidden; box-shadow:0 16px 32px -20px rgba(100,21,43,0.32);">
                    <img src="{wing_b64}" alt="Air India widebody wing" style="width:100%; height:240px; object-fit:cover; display:block;" />
                </div>
                """,
                unsafe_allow_html=True,
            )
    with col_table:
        _panel_header("Fleet Summary Table", "Aggregated operational efficiency by aircraft type")
        route_month = flights_df.drop_duplicates(subset=["year", "month_num", "route"])
        fleet_tbl = (
            route_month.groupby("aircraft", as_index=False)
            .agg(
                flights=("flights", "sum"),
                load_factor=("load_factor_pct", "mean"),
                otp=("otp_pct", "mean"),
                fuel_idx=("fuel_efficiency_idx", "mean"),
            )
            .sort_values("flights", ascending=False)
        )
        fleet_tbl.columns = ["Aircraft", "Flights", "Load Factor (%)", "OTP (%)", "Fuel Index"]
        st.dataframe(fleet_tbl, use_container_width=True, hide_index=True)


def render_delays_page(flights_df: pd.DataFrame, delays_df: pd.DataFrame) -> None:
    """Page 4: Flight Delay Analysis & On-Time Performance."""
    c1, c2 = st.columns([1, 1], gap="large")
    with c1:
        _panel_header("Flight Delay Analysis", "Volume of delayed flights by contributing cause")
        st.plotly_chart(charts.chart_delay_analysis(delays_df), use_container_width=True)
    with c2:
        _panel_header("Aircraft Reliability Comparison", "Average on-time performance vs seat load factor")
        st.plotly_chart(charts.chart_aircraft_performance(flights_df), use_container_width=True)

    _panel_header("Hub On-Time Performance Breakdown", "Delayed flight counts and average delay minutes by hub")
    route_month = flights_df.drop_duplicates(subset=["year", "month_num", "route"])
    hub_tbl = (
        route_month.groupby("origin_hub", as_index=False)
        .agg(
            flights=("flights", "sum"),
            delayed=("delayed_flights", "sum"),
            otp_pct=("otp_pct", "mean"),
            avg_delay=("avg_delay_min", "mean"),
        )
        .sort_values("otp_pct", ascending=False)
    )
    hub_tbl.columns = ["Origin Hub", "Total Flights", "Delayed Flights", "OTP (%)", "Avg Delay (min)"]
    st.dataframe(hub_tbl, use_container_width=True, hide_index=True)


def render_customer_page(flights_df: pd.DataFrame, sat_df: pd.DataFrame) -> None:
    """Page 5: Customer Experience & Cabin Class Distribution."""
    c1, c2 = st.columns([1, 1.15], gap="large")
    with c1:
        _panel_header("Passenger Class Distribution", "Share of guests travelling in each cabin class")
        st.plotly_chart(charts.chart_cabin_distribution(flights_df), use_container_width=True)
    with c2:
        _panel_header("Customer Satisfaction", "Average rating out of 5.0 across key service categories")
        st.plotly_chart(charts.chart_customer_satisfaction(sat_df), use_container_width=True)

    _panel_header("Satisfaction Scorecard by Cabin", "Detailed average ratings across guest experience pillars")
    pivot = sat_df.pivot_table(index="cabin_class", columns="category", values="score", aggfunc="mean").round(2)
    st.dataframe(pivot, use_container_width=True)
