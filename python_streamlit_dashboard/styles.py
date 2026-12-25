"""
styles.py
---------
Custom CSS for the Air India Airline Analytics Dashboard.
Implements a strict red, burgundy, white, warm off-white, and neutral grey
glassmorphism theme inside Streamlit — zero purple, blue, green, or neon tones.
"""

import base64
from pathlib import Path

# Strict Air India Brand Colour Tokens
PRIMARY_RED = "#D71920"
DEEP_BURGUNDY = "#A30D2D"
WHITE = "#FFFFFF"
WARM_OFF_WHITE = "#F7F3F2"
DARK_BURGUNDY = "#64152B"
NEUTRAL_GREY = "#78716C"
BORDER_WARM = "rgba(100, 21, 43, 0.12)"


def image_to_base64(image_path: Path) -> str:
    """Safely encode a local JPG/PNG image so it embeds reliably in Streamlit HTML."""
    if not image_path.exists():
        return ""
    encoded = base64.b64encode(image_path.read_bytes()).decode("utf-8")
    return f"data:image/jpeg;base64,{encoded}"


def get_custom_css() -> str:
    """Return the complete custom CSS stylesheet injected into Streamlit."""
    return f"""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

    :root {{
        --ai-red: {PRIMARY_RED};
        --ai-burgundy: {DEEP_BURGUNDY};
        --ai-white: {WHITE};
        --ai-bg: {WARM_OFF_WHITE};
        --ai-ink: {DARK_BURGUNDY};
        --ai-muted: {NEUTRAL_GREY};
        --ai-border: {BORDER_WARM};
    }}

    /* Global page canvas — clean white with subtle warm alabaster atmosphere */
    .stApp {{
        background:
            radial-gradient(circle at 12% 4%, rgba(215, 25, 32, 0.055), transparent 36%),
            radial-gradient(circle at 88% 12%, rgba(163, 13, 45, 0.045), transparent 34%),
            linear-gradient(180deg, #FFFFFF 0%, #F7F3F2 55%, #FFFFFF 100%);
        color: var(--ai-ink);
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }}

    /* Hide default Streamlit chrome while keeping sidebar toggle usable */
    #MainMenu, footer {{ visibility: hidden; }}
    header[data-testid="stHeader"] {{
        background: rgba(255, 255, 255, 0.72);
        backdrop-filter: blur(12px);
    }}

    /* Main content container width & breathing room */
    .block-container {{
        padding-top: 1.5rem;
        padding-bottom: 3rem;
        max-width: 1380px;
    }}

    /* Frosted glass sidebar */
    section[data-testid="stSidebar"] {{
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.90) 0%, rgba(247, 243, 242, 0.92) 100%);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border-right: 1px solid rgba(100, 21, 43, 0.10);
    }}

    section[data-testid="stSidebar"] * {{
        color: var(--ai-ink);
    }}

    .sidebar-brand {{
        padding: 0.75rem 0 1.25rem 0;
        border-bottom: 1px solid rgba(100, 21, 43, 0.10);
        margin-bottom: 1rem;
    }}

    .sidebar-brand-title {{
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.75rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ai-red);
        line-height: 1.1;
        margin: 0;
    }}

    .sidebar-brand-sub {{
        font-size: 0.75rem;
        color: var(--ai-muted);
        margin-top: 0.25rem;
        letter-spacing: 0.02em;
    }}

    /* Hero banner with aircraft photography and measured burgundy scrim */
    .ai-hero {{
        position: relative;
        border-radius: 20px;
        overflow: hidden;
        min-height: 220px;
        background: linear-gradient(125deg, #64152B 0%, #A30D2D 52%, #D71920 100%);
        box-shadow: 0 20px 44px -22px rgba(100, 21, 43, 0.34);
        border: 1px solid rgba(255, 255, 255, 0.65);
        margin-bottom: 1.5rem;
        display: flex;
        align-items: flex-end;
    }}

    .ai-hero-bg {{
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 45%;
    }}

    .ai-hero-scrim {{
        position: absolute;
        inset: 0;
        background: linear-gradient(
            90deg,
            rgba(100, 21, 43, 0.90) 0%,
            rgba(163, 13, 45, 0.68) 44%,
            rgba(215, 25, 32, 0.18) 100%
        );
    }}

    .ai-hero-content {{
        position: relative;
        z-index: 2;
        padding: 2.1rem 2.4rem;
        max-width: 680px;
    }}

    .ai-hero-title {{
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 3.1rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #FFFFFF;
        margin: 0;
        line-height: 1.05;
    }}

    .ai-hero-subtitle {{
        font-size: 1.05rem;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.92);
        margin: 0.45rem 0 0.75rem 0;
        letter-spacing: 0.02em;
    }}

    .ai-hero-meta {{
        font-size: 0.78rem;
        color: rgba(255, 255, 255, 0.80);
        letter-spacing: 0.02em;
    }}

    /* Frosted white glass KPI cards */
    .kpi-card {{
        background: rgba(255, 255, 255, 0.78);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.92);
        border-radius: 16px;
        padding: 1.15rem 1.25rem;
        box-shadow:
            0 12px 28px -18px rgba(100, 21, 43, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
        transition: transform 180ms ease, box-shadow 180ms ease;
        height: 100%;
    }}

    .kpi-card:hover {{
        transform: translateY(-2px);
        box-shadow: 0 16px 32px -18px rgba(163, 13, 45, 0.28);
    }}

    .kpi-label {{
        font-size: 0.76rem;
        font-weight: 600;
        color: var(--ai-muted);
        margin-bottom: 0.5rem;
        letter-spacing: 0.02em;
    }}

    .kpi-value {{
        font-family: 'JetBrains Mono', monospace;
        font-variant-numeric: tabular-nums;
        font-size: 1.55rem;
        font-weight: 600;
        color: var(--ai-ink);
        line-height: 1.15;
    }}

    .kpi-accent {{
        height: 3px;
        width: 36px;
        border-radius: 999px;
        background: linear-gradient(90deg, {PRIMARY_RED} 0%, {DEEP_BURGUNDY} 100%);
        margin: 0.65rem 0 0.45rem 0;
    }}

    .kpi-note {{
        font-size: 0.72rem;
        color: var(--ai-muted);
    }}

    /* Frosted section / chart panels */
    .glass-panel {{
        background: rgba(255, 255, 255, 0.76);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.92);
        border-radius: 18px;
        padding: 1.25rem 1.4rem;
        box-shadow: 0 12px 30px -20px rgba(100, 21, 43, 0.20);
        margin-bottom: 1rem;
    }}

    .panel-title {{
        font-size: 1.02rem;
        font-weight: 700;
        color: var(--ai-ink);
        margin: 0 0 0.2rem 0;
    }}

    .panel-subtitle {{
        font-size: 0.80rem;
        color: var(--ai-muted);
        margin: 0 0 0.5rem 0;
    }}

    /* Streamlit buttons & downloads — Air India red gradient only */
    div.stButton > button,
    div.stDownloadButton > button {{
        background: linear-gradient(135deg, {PRIMARY_RED} 0%, {DEEP_BURGUNDY} 100%);
        color: #FFFFFF !important;
        border: none;
        border-radius: 10px;
        padding: 0.5rem 1rem;
        font-weight: 600;
        font-size: 0.82rem;
        box-shadow: 0 8px 18px -10px rgba(163, 13, 45, 0.55);
        transition: opacity 160ms ease, transform 160ms ease;
    }}

    div.stButton > button:hover,
    div.stDownloadButton > button:hover {{
        opacity: 0.93;
        transform: translateY(-1px);
        color: #FFFFFF !important;
    }}

    /* Style Streamlit radio navigation cleanly */
    div[data-testid="stRadio"] > label {{
        font-weight: 600;
        color: var(--ai-ink);
    }}

    /* Style multiselect tags in burgundy instead of Streamlit default red-orange */
    span[data-baseweb="tag"] {{
        background-color: {DEEP_BURGUNDY} !important;
        color: #FFFFFF !important;
        border-radius: 6px !important;
    }}

    /* Subtle styled DataFrame wrapper */
    div[data-testid="stDataFrame"] {{
        background: rgba(255, 255, 255, 0.82);
        border-radius: 14px;
        border: 1px solid rgba(100, 21, 43, 0.10);
        padding: 0.25rem;
    }}

    /* Notice strip */
    .sim-notice {{
        font-size: 0.78rem;
        color: var(--ai-muted);
        border-top: 1px solid rgba(100, 21, 43, 0.10);
        padding-top: 0.9rem;
        margin-top: 2rem;
        text-align: center;
    }}
    </style>
    """
