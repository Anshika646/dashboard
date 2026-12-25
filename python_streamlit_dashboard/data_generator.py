"""
data_generator.py
-----------------
Generates realistic, deterministic SIMULATED operational data for the
Air India Airline Analytics Dashboard using Pandas and NumPy.

All figures are clearly simulated for educational and executive demo purposes.
Beginner tip: Change `seed=42` below if you want a different random variation.
"""

from typing import Dict, List, Tuple
import numpy as np
import pandas as pd

# Reference metadata for Air India-inspired routes
ROUTES_CATALOG: List[Dict[str, object]] = [
    {"route": "DEL–BOM", "origin": "DEL", "dest": "BOM", "region": "Domestic", "route_type": "Domestic", "distance_km": 1148, "base_fare": 7200, "aircraft": "A321neo"},
    {"route": "DEL–BLR", "origin": "DEL", "dest": "BLR", "region": "Domestic", "route_type": "Domestic", "distance_km": 1740, "base_fare": 8400, "aircraft": "A320neo"},
    {"route": "BOM–BLR", "origin": "BOM", "dest": "BLR", "region": "Domestic", "route_type": "Domestic", "distance_km": 842, "base_fare": 6100, "aircraft": "A320neo"},
    {"route": "DEL–MAA", "origin": "DEL", "dest": "MAA", "region": "Domestic", "route_type": "Domestic", "distance_km": 1760, "base_fare": 8600, "aircraft": "A321neo"},
    {"route": "DEL–CCU", "origin": "DEL", "dest": "CCU", "region": "Domestic", "route_type": "Domestic", "distance_km": 1305, "base_fare": 7500, "aircraft": "A320neo"},
    {"route": "BOM–HYD", "origin": "BOM", "dest": "HYD", "region": "Domestic", "route_type": "Domestic", "distance_km": 620, "base_fare": 5400, "aircraft": "A320neo"},
    {"route": "DEL–LHR", "origin": "DEL", "dest": "LHR", "region": "Europe", "route_type": "International", "distance_km": 6720, "base_fare": 68500, "aircraft": "A350-900"},
    {"route": "BOM–LHR", "origin": "BOM", "dest": "LHR", "region": "Europe", "route_type": "International", "distance_km": 7200, "base_fare": 71000, "aircraft": "B787-8"},
    {"route": "DEL–JFK", "origin": "DEL", "dest": "JFK", "region": "North America", "route_type": "International", "distance_km": 11760, "base_fare": 98000, "aircraft": "A350-900"},
    {"route": "BOM–EWR", "origin": "BOM", "dest": "EWR", "region": "North America", "route_type": "International", "distance_km": 12540, "base_fare": 102000, "aircraft": "B777-300ER"},
    {"route": "DEL–SFO", "origin": "DEL", "dest": "SFO", "region": "North America", "route_type": "International", "distance_km": 12370, "base_fare": 108500, "aircraft": "B777-300ER"},
    {"route": "DEL–DXB", "origin": "DEL", "dest": "DXB", "region": "Middle East", "route_type": "International", "distance_km": 2200, "base_fare": 24500, "aircraft": "B787-8"},
    {"route": "BOM–DXB", "origin": "BOM", "dest": "DXB", "region": "Middle East", "route_type": "International", "distance_km": 1930, "base_fare": 22800, "aircraft": "A321neo"},
    {"route": "DEL–SIN", "origin": "DEL", "dest": "SIN", "region": "Asia-Pacific", "route_type": "International", "distance_km": 4150, "base_fare": 34000, "aircraft": "B787-9"},
    {"route": "BLR–SIN", "origin": "BLR", "dest": "SIN", "region": "Asia-Pacific", "route_type": "International", "distance_km": 3170, "base_fare": 29500, "aircraft": "A321neo"},
    {"route": "DEL–FRA", "origin": "DEL", "dest": "FRA", "region": "Europe", "route_type": "International", "distance_km": 6120, "base_fare": 62000, "aircraft": "B787-9"},
]

CABIN_SHARES: Dict[str, Tuple[float, float]] = {
    # Cabin: (passenger share, fare multiplier)
    "Economy": (0.71, 1.00),
    "Premium Economy": (0.14, 1.65),
    "Business": (0.12, 3.85),
    "First Class": (0.03, 6.40),
}

DELAY_CAUSES: List[str] = [
    "Air Traffic Control",
    "Weather & Visibility",
    "Technical Maintenance",
    "Crew & Turnaround",
    "Late Incoming Aircraft",
]

AIRCRAFT_BASE_SPECS: Dict[str, Dict[str, float]] = {
    "A350-900": {"capacity": 316, "otp_bias": 4.2, "csat_bias": 0.35, "fuel_efficiency": 94},
    "B787-9": {"capacity": 296, "otp_bias": 2.8, "csat_bias": 0.25, "fuel_efficiency": 91},
    "B787-8": {"capacity": 256, "otp_bias": 1.2, "csat_bias": 0.10, "fuel_efficiency": 86},
    "B777-300ER": {"capacity": 342, "otp_bias": -1.4, "csat_bias": 0.05, "fuel_efficiency": 78},
    "A321neo": {"capacity": 210, "otp_bias": 2.4, "csat_bias": 0.12, "fuel_efficiency": 92},
    "A320neo": {"capacity": 164, "otp_bias": 1.8, "csat_bias": 0.02, "fuel_efficiency": 89},
}

SATISFACTION_CATEGORIES = [
    "Cabin Comfort",
    "In-Flight Dining",
    "Crew Hospitality",
    "On-Time Arrival",
    "Digital Booking",
    "Entertainment (IFE)",
]


def generate_airline_dataset(seed: int = 42) -> Tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    """
    Create three linked Pandas DataFrames representing simulated Air India performance:
      1. flights_df: Monthly aggregated operations by route, year, month, and cabin class.
      2. delays_df: Delay incident breakdown by year, month, hub, route_type, and delay cause.
      3. satisfaction_df: Customer satisfaction category ratings by cabin class and aircraft.
    """
    rng = np.random.default_rng(seed)
    years = [2024, 2025, 2026]
    months = list(range(1, 13))
    month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    # Seasonal travel demand curve (peaks in May-Jun summer and Oct-Dec festive season)
    seasonality = np.array([0.94, 0.90, 0.97, 1.01, 1.09, 1.06, 0.95, 0.96, 0.98, 1.08, 1.13, 1.16])

    flight_rows = []
    delay_rows = []

    for year in years:
        # Realistic multi-year growth as fleet modernization progresses
        year_growth = 1.0 + (year - 2024) * 0.11
        fare_inflation = 1.0 + (year - 2024) * 0.045
        otp_improvement = (year - 2024) * 2.1

        for month in months:
            season = seasonality[month - 1]
            date_str = f"{year}-{month:02d}-01"

            for r in ROUTES_CATALOG:
                aircraft = str(r["aircraft"])
                specs = AIRCRAFT_BASE_SPECS[aircraft]

                # Monthly flight frequency per route
                base_flights = 120 if r["route_type"] == "Domestic" else 34
                total_flights = int(round(base_flights * season * year_growth * rng.uniform(0.94, 1.06)))
                total_flights = max(total_flights, 12)

                # Load factor slightly higher in peak months
                load_factor = float(np.clip(0.76 + (season - 1.0) * 0.45 + rng.normal(0.03, 0.025), 0.68, 0.95))
                total_pax = int(round(total_flights * specs["capacity"] * load_factor))

                # On-Time Performance (within 15 min of scheduled arrival)
                monsoon_penalty = 5.2 if month in (7, 8) and r["route_type"] == "Domestic" else 0.0
                fog_penalty = 4.6 if month in (12, 1) and r["origin"] == "DEL" else 0.0
                otp_pct = float(np.clip(
                    81.5 + specs["otp_bias"] + otp_improvement - monsoon_penalty - fog_penalty + rng.normal(0, 2.2),
                    64.0,
                    96.0,
                ))
                delayed_flights = int(round(total_flights * (1 - otp_pct / 100.0)))
                avg_delay_min = float(np.clip(18.0 + monsoon_penalty * 2.4 + fog_penalty * 2.0 + rng.normal(0, 4.5), 11.0, 56.0))

                # Split metrics across passenger cabins
                for cabin, (share, fare_mult) in CABIN_SHARES.items():
                    # Domestic flights rarely have First Class; redistribute minimally
                    if r["route_type"] == "Domestic" and cabin == "First Class":
                        continue

                    adj_share = share
                    if r["route_type"] == "Domestic" and cabin == "Economy":
                        adj_share = share + 0.03

                    pax = max(1, int(round(total_pax * adj_share)))
                    avg_ticket_price = float(round(r["base_fare"] * fare_mult * fare_inflation * (0.94 + season * 0.08) * rng.uniform(0.95, 1.05), 0))
                    revenue_inr = pax * avg_ticket_price

                    cabin_csat_bonus = {"Economy": -0.18, "Premium Economy": 0.10, "Business": 0.38, "First Class": 0.56}[cabin]
                    csat_score = float(np.clip(
                        4.05 + specs["csat_bias"] + cabin_csat_bonus + (year - 2024) * 0.09 + (otp_pct - 80) * 0.012 + rng.normal(0, 0.08),
                        3.1,
                        5.0,
                    ))

                    flight_rows.append({
                        "date": pd.to_datetime(date_str),
                        "year": year,
                        "month_num": month,
                        "month": month_names[month - 1],
                        "route": r["route"],
                        "origin_hub": r["origin"],
                        "destination": r["dest"],
                        "region": r["region"],
                        "route_type": r["route_type"],
                        "aircraft": aircraft,
                        "cabin_class": cabin,
                        "distance_km": r["distance_km"],
                        "flights": total_flights,  # Route-level flight count
                        "passengers": pax,
                        "revenue_inr": revenue_inr,
                        "avg_ticket_price": avg_ticket_price,
                        "load_factor_pct": round(load_factor * 100.0, 1),
                        "otp_pct": round(otp_pct, 1),
                        "delayed_flights": delayed_flights,
                        "avg_delay_min": round(avg_delay_min, 1),
                        "fuel_efficiency_idx": specs["fuel_efficiency"],
                        "csat_score": round(csat_score, 2),
                    })

                # Record delay cause allocation for this route-month
                cause_weights = np.array([0.27, 0.24 if (monsoon_penalty + fog_penalty > 0) else 0.15, 0.16, 0.19, 0.23])
                cause_weights = cause_weights / cause_weights.sum()
                cause_counts = rng.multinomial(max(1, delayed_flights), cause_weights)
                for cause, count in zip(DELAY_CAUSES, cause_counts):
                    if count > 0:
                        delay_rows.append({
                            "year": year,
                            "month_num": month,
                            "month": month_names[month - 1],
                            "origin_hub": r["origin"],
                            "region": r["region"],
                            "route_type": r["route_type"],
                            "aircraft": aircraft,
                            "delay_cause": cause,
                            "incidents": int(count),
                            "avg_delay_min": round(float(avg_delay_min * rng.uniform(0.82, 1.24)), 1),
                        })

    flights_df = pd.DataFrame(flight_rows)
    delays_df = pd.DataFrame(delay_rows)

    # Customer satisfaction category scorecard
    sat_rows = []
    for aircraft, specs in AIRCRAFT_BASE_SPECS.items():
        for cabin in CABIN_SHARES.keys():
            cabin_bonus = {"Economy": -0.22, "Premium Economy": 0.10, "Business": 0.36, "First Class": 0.54}[cabin]
            for cat in SATISFACTION_CATEGORIES:
                base = {
                    "Cabin Comfort": 4.18,
                    "In-Flight Dining": 4.35,
                    "Crew Hospitality": 4.48,
                    "On-Time Arrival": 4.02,
                    "Digital Booking": 4.24,
                    "Entertainment (IFE)": 3.96,
                }[cat]
                score = float(np.clip(base + specs["csat_bias"] + cabin_bonus + rng.normal(0, 0.06), 3.1, 5.0))
                sat_rows.append({
                    "aircraft": aircraft,
                    "cabin_class": cabin,
                    "category": cat,
                    "score": round(score, 2),
                })

    satisfaction_df = pd.DataFrame(sat_rows)
    return flights_df, delays_df, satisfaction_df


def filter_datasets(
    flights_df: pd.DataFrame,
    delays_df: pd.DataFrame,
    satisfaction_df: pd.DataFrame,
    years: List[int],
    route_type: str,
    regions: List[str],
    cabins: List[str],
    aircraft_types: List[str],
) -> Tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    """Apply interactive sidebar filters consistently across all three DataFrames."""
    f = flights_df.copy()
    d = delays_df.copy()
    s = satisfaction_df.copy()

    if years:
        f = f[f["year"].isin(years)]
        d = d[d["year"].isin(years)]
    if route_type != "All":
        f = f[f["route_type"] == route_type]
        d = d[d["route_type"] == route_type]
    if regions:
        f = f[f["region"].isin(regions)]
        d = d[d["region"].isin(regions)]
    if cabins:
        f = f[f["cabin_class"].isin(cabins)]
        s = s[s["cabin_class"].isin(cabins)]
    if aircraft_types:
        f = f[f["aircraft"].isin(aircraft_types)]
        d = d[d["aircraft"].isin(aircraft_types)]
        s = s[s["aircraft"].isin(aircraft_types)]

    return f, d, s


def compute_kpis(df: pd.DataFrame) -> Dict[str, float]:
    """
    Calculate the 6 executive KPI cards from the filtered flight DataFrame.
    Note: Flight counts are deduplicated at the route-year-month level so cabins
    on the same route are not double-counted.
    """
    if df.empty:
        return {
            "total_flights": 0,
            "total_passengers": 0,
            "total_revenue_cr": 0.0,
            "avg_ticket_price": 0.0,
            "otp_pct": 0.0,
            "csat_score": 0.0,
            "load_factor_pct": 0.0,
        }

    # Deduplicate route-month flights to avoid multiplying flight count across cabins
    route_month = df.drop_duplicates(subset=["year", "month_num", "route"])
    total_flights = int(route_month["flights"].sum())
    total_passengers = int(df["passengers"].sum())
    total_revenue_inr = float(df["revenue_inr"].sum())
    avg_ticket_price = float(total_revenue_inr / total_passengers) if total_passengers > 0 else 0.0
    otp_pct = float(route_month["otp_pct"].mean())
    load_factor_pct = float(route_month["load_factor_pct"].mean())
    csat_score = float(np.average(df["csat_score"], weights=df["passengers"])) if total_passengers > 0 else 0.0

    return {
        "total_flights": total_flights,
        "total_passengers": total_passengers,
        "total_revenue_cr": total_revenue_inr / 1e7,  # Convert INR to Crores
        "avg_ticket_price": avg_ticket_price,
        "otp_pct": otp_pct,
        "csat_score": csat_score,
        "load_factor_pct": load_factor_pct,
    }


def format_inr_crores(value_cr: float) -> str:
    """Format INR revenue nicely in Crores (e.g., ₹4,820 Cr)."""
    return f"₹{value_cr:,.0f} Cr"
