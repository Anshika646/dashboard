"""
charts.py
---------
All 7 interactive Plotly visualizations for the Air India Analytics Dashboard.

Strict colour policy:
  - Primary data:   #D71920 (Air India Red)
  - Secondary data: #A30D2D (Deep Burgundy)
  - Supporting:     #64152B (Dark Burgundy), #C85A60 (Muted Rose-Red), neutral greys
  - No purple, blue, green, or neon colours anywhere.
"""

import pandas as pd
import plotly.graph_objects as go

PRIMARY_RED = "#D71920"
DEEP_BURGUNDY = "#A30D2D"
DARK_BURGUNDY = "#64152B"
ROSE_ACCENT = "#C44D56"
SOFT_CRIMSON = "#E47A7E"
NEUTRAL_GREY = "#78716C"
LIGHT_GREY = "#E7E2E0"
TEXT_COLOR = "#64152B"

RED_SHADES = [PRIMARY_RED, DEEP_BURGUNDY, DARK_BURGUNDY, ROSE_ACCENT, SOFT_CRIMSON, "#9E8E8D"]
MONTH_ORDER = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def _apply_executive_layout(fig: go.Figure, height: int = 340, y_title: str = "") -> go.Figure:
    """Apply clean white/translucent styling, typography, and gridlines across charts."""
    fig.update_layout(
        height=height,
        margin=dict(l=16, r=16, t=20, b=16),
        paper_bgcolor="rgba(255,255,255,0)",
        plot_bgcolor="rgba(255,255,255,0)",
        font=dict(family="Plus Jakarta Sans, sans-serif", color=TEXT_COLOR, size=12),
        legend=dict(
            orientation="h",
            yanchor="bottom",
            y=1.02,
            xanchor="right",
            x=1.0,
            font=dict(size=11, color=NEUTRAL_GREY),
            bgcolor="rgba(255,255,255,0)",
        ),
        xaxis=dict(
            showgrid=False,
            linecolor=LIGHT_GREY,
            tickfont=dict(color=NEUTRAL_GREY, size=11),
            title="",
        ),
        yaxis=dict(
            gridcolor="rgba(120, 113, 108, 0.14)",
            zeroline=False,
            tickfont=dict(color=NEUTRAL_GREY, size=11),
            title=dict(text=y_title, font=dict(size=11, color=NEUTRAL_GREY)),
        ),
        hoverlabel=dict(
            bgcolor="#FFFFFF",
            bordercolor=DEEP_BURGUNDY,
            font=dict(family="Plus Jakarta Sans, sans-serif", color=DARK_BURGUNDY, size=12),
        ),
    )
    return fig


def chart_monthly_revenue(df: pd.DataFrame) -> go.Figure:
    """Chart 1: Monthly revenue trend (in ₹ Crores) comparing selected years."""
    monthly = (
        df.groupby(["year", "month_num", "month"], as_index=False)["revenue_inr"]
        .sum()
        .assign(revenue_cr=lambda x: x["revenue_inr"] / 1e7)
        .sort_values(["year", "month_num"])
    )
    fig = go.Figure()
    years = sorted(monthly["year"].unique())
    palette = [NEUTRAL_GREY, DEEP_BURGUNDY, PRIMARY_RED]

    for idx, yr in enumerate(years):
        sub = monthly[monthly["year"] == yr]
        color = palette[idx % len(palette)]
        is_latest = idx == len(years) - 1
        fig.add_trace(
            go.Scatter(
                x=sub["month"],
                y=sub["revenue_cr"],
                name=str(yr),
                mode="lines+markers",
                line=dict(color=color, width=3 if is_latest else 2, shape="spline"),
                marker=dict(size=6 if is_latest else 5, color=color),
                fill="tozeroy" if is_latest else "none",
                fillcolor="rgba(215, 25, 32, 0.08)" if is_latest else None,
                hovertemplate=f"<b>%{{x}} {yr}</b><br>Revenue: ₹%{{y:,.1f}} Cr<extra></extra>",
            )
        )
    fig.update_xaxes(categoryorder="array", categoryarray=MONTH_ORDER)
    return _apply_executive_layout(fig, height=340, y_title="₹ Crores")


def chart_passenger_traffic(df: pd.DataFrame) -> go.Figure:
    """Chart 2: Passenger traffic trends split by Domestic vs International."""
    grouped = (
        df.groupby(["month_num", "month", "route_type"], as_index=False)["passengers"]
        .sum()
        .sort_values("month_num")
    )
    fig = go.Figure()
    for r_type, color in [("Domestic", PRIMARY_RED), ("International", DEEP_BURGUNDY)]:
        sub = grouped[grouped["route_type"] == r_type]
        if sub.empty:
            continue
        fig.add_trace(
            go.Bar(
                x=sub["month"],
                y=sub["passengers"] / 1000.0,
                name=r_type,
                marker=dict(color=color, line=dict(width=0)),
                hovertemplate=f"<b>%{{x}} — {r_type}</b><br>Passengers: %{{y:,.1f}}k<extra></extra>",
            )
        )
    fig.update_layout(barmode="stack", bargap=0.28)
    fig.update_xaxes(categoryorder="array", categoryarray=MONTH_ORDER)
    return _apply_executive_layout(fig, height=340, y_title="Passengers (Thousands)")


def chart_top_routes(df: pd.DataFrame, top_n: int = 8) -> go.Figure:
    """Chart 3: Top flight routes ranked by total revenue (₹ Crores)."""
    routes = (
        df.groupby(["route", "route_type"], as_index=False)["revenue_inr"]
        .sum()
        .assign(revenue_cr=lambda x: x["revenue_inr"] / 1e7)
        .sort_values("revenue_cr", ascending=False)
        .head(top_n)
        .sort_values("revenue_cr", ascending=True)
    )
    colors = [PRIMARY_RED if rt == "International" else DEEP_BURGUNDY for rt in routes["route_type"]]
    fig = go.Figure(
        go.Bar(
            x=routes["revenue_cr"],
            y=routes["route"],
            orientation="h",
            marker=dict(color=colors, line=dict(width=0)),
            text=[f"₹{v:,.0f} Cr" for v in routes["revenue_cr"]],
            textposition="outside",
            textfont=dict(size=11, color=DARK_BURGUNDY),
            customdata=routes["route_type"],
            hovertemplate="<b>%{y}</b> (%{customdata})<br>Revenue: ₹%{x:,.1f} Cr<extra></extra>",
        )
    )
    fig.update_xaxes(showgrid=True, gridcolor="rgba(120, 113, 108, 0.14)", title="₹ Crores")
    fig.update_yaxes(showgrid=False)
    fig = _apply_executive_layout(fig, height=360)
    fig.update_layout(margin=dict(l=16, r=72, t=16, b=24))
    return fig


def chart_cabin_distribution(df: pd.DataFrame) -> go.Figure:
    """Chart 4: Passenger class distribution donut chart."""
    cabins = (
        df.groupby("cabin_class", as_index=False)["passengers"]
        .sum()
        .sort_values("passengers", ascending=False)
    )
    color_map = {
        "Economy": PRIMARY_RED,
        "Premium Economy": DEEP_BURGUNDY,
        "Business": DARK_BURGUNDY,
        "First Class": NEUTRAL_GREY,
    }
    colors = [color_map.get(c, ROSE_ACCENT) for c in cabins["cabin_class"]]

    fig = go.Figure(
        go.Pie(
            labels=cabins["cabin_class"],
            values=cabins["passengers"],
            hole=0.60,
            marker=dict(colors=colors, line=dict(color="#FFFFFF", width=2)),
            textinfo="percent",
            textfont=dict(size=12, color="#FFFFFF"),
            hovertemplate="<b>%{label}</b><br>Passengers: %{value:,.0f}<br>Share: %{percent}<extra></extra>",
        )
    )
    fig.update_layout(
        height=340,
        margin=dict(l=16, r=16, t=20, b=16),
        paper_bgcolor="rgba(255,255,255,0)",
        font=dict(family="Plus Jakarta Sans, sans-serif", color=TEXT_COLOR),
        legend=dict(orientation="h", yanchor="bottom", y=-0.08, xanchor="center", x=0.5),
        annotations=[
            dict(
                text=f"<b>{cabins['passengers'].sum()/1e6:.2f}M</b><br><span style='font-size:11px;color:#78716C'>Passengers</span>",
                x=0.5,
                y=0.5,
                showarrow=False,
                font=dict(size=18, color=DARK_BURGUNDY, family="JetBrains Mono, monospace"),
            )
        ],
    )
    return fig


def chart_delay_analysis(delays_df: pd.DataFrame) -> go.Figure:
    """Chart 5: Flight delay analysis by root cause."""
    grouped = (
        delays_df.groupby("delay_cause", as_index=False)["incidents"]
        .sum()
        .sort_values("incidents", ascending=True)
    )
    colors = [SOFT_CRIMSON, ROSE_ACCENT, NEUTRAL_GREY, DEEP_BURGUNDY, PRIMARY_RED][-len(grouped):]
    fig = go.Figure(
        go.Bar(
            x=grouped["incidents"],
            y=grouped["delay_cause"],
            orientation="h",
            marker=dict(color=colors, line=dict(width=0)),
            text=[f"{int(v):,}" for v in grouped["incidents"]],
            textposition="outside",
            textfont=dict(size=11, color=DARK_BURGUNDY),
            hovertemplate="<b>%{y}</b><br>Delayed flights: %{x:,.0f}<extra></extra>",
        )
    )
    fig.update_xaxes(showgrid=True, gridcolor="rgba(120, 113, 108, 0.14)", title="Delayed Flights")
    fig.update_yaxes(showgrid=False)
    fig = _apply_executive_layout(fig, height=340)
    fig.update_layout(margin=dict(l=16, r=56, t=16, b=24))
    return fig


def chart_aircraft_performance(df: pd.DataFrame) -> go.Figure:
    """Chart 6: Aircraft performance — On-Time Performance (%) vs Load Factor (%)."""
    route_month = df.drop_duplicates(subset=["year", "month_num", "route"])
    fleet = (
        route_month.groupby("aircraft", as_index=False)
        .agg(
            otp_pct=("otp_pct", "mean"),
            load_factor_pct=("load_factor_pct", "mean"),
            flights=("flights", "sum"),
            fuel_idx=("fuel_efficiency_idx", "mean"),
        )
        .sort_values("flights", ascending=False)
        .reset_index(drop=True)
    )
    fig = go.Figure()
    for idx, row in fleet.iterrows():
        fig.add_trace(
            go.Scatter(
                x=[row["load_factor_pct"]],
                y=[row["otp_pct"]],
                mode="markers+text",
                name=row["aircraft"],
                text=[row["aircraft"]],
                textposition="top center",
                textfont=dict(size=11, color=DARK_BURGUNDY),
                marker=dict(
                    size=max(18, min(48, row["flights"] / 180.0)),
                    color=RED_SHADES[idx % len(RED_SHADES)],
                    opacity=0.88,
                    line=dict(color="#FFFFFF", width=2),
                ),
                hovertemplate=(
                    f"<b>{row['aircraft']}</b><br>"
                    f"Load Factor: {row['load_factor_pct']:.1f}%<br>"
                    f"On-Time Perf: {row['otp_pct']:.1f}%<br>"
                    f"Flights: {int(row['flights']):,}<br>"
                    f"Fuel Efficiency Index: {row['fuel_idx']:.0f}/100<extra></extra>"
                ),
            )
        )
    fig = _apply_executive_layout(fig, height=360, y_title="On-Time Performance (%)")
    fig.update_layout(showlegend=False)
    fig.update_xaxes(showgrid=True, gridcolor="rgba(120, 113, 108, 0.14)", title="Average Load Factor (%)")
    return fig


def chart_customer_satisfaction(sat_df: pd.DataFrame) -> go.Figure:
    """Chart 7: Customer satisfaction scores across service categories (out of 5.0)."""
    grouped = (
        sat_df.groupby("category", as_index=False)["score"]
        .mean()
        .sort_values("score", ascending=True)
    )
    colors = [
        PRIMARY_RED if v >= 4.35 else (DEEP_BURGUNDY if v >= 4.15 else NEUTRAL_GREY)
        for v in grouped["score"]
    ]
    fig = go.Figure(
        go.Bar(
            x=grouped["score"],
            y=grouped["category"],
            orientation="h",
            marker=dict(color=colors, line=dict(width=0)),
            text=[f"{v:.2f} / 5" for v in grouped["score"]],
            textposition="outside",
            textfont=dict(size=11, color=DARK_BURGUNDY),
            hovertemplate="<b>%{y}</b><br>Average Score: %{x:.2f} / 5.00<extra></extra>",
        )
    )
    fig.update_xaxes(range=[0, 5.2], showgrid=True, gridcolor="rgba(120, 113, 108, 0.14)", title="Rating (out of 5.0)")
    fig.update_yaxes(showgrid=False)
    fig = _apply_executive_layout(fig, height=340)
    fig.update_layout(margin=dict(l=16, r=64, t=16, b=24))
    return fig
