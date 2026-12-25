# Air India — Airline Performance & Business Intelligence

A beginner-friendly, executive-grade airline analytics dashboard built entirely with **Python**, **Streamlit**, **Pandas**, **NumPy**, **Plotly**, and **custom CSS**.

> **Data Notice:** All operational, financial, route, delay, and customer satisfaction metrics in this project are **clearly labelled simulated data** created deterministically with NumPy for analytics demonstration.

## Strict Air India Brand Palette

- **Primary Red:** `#D71920`
- **Deep Burgundy:** `#A30D2D`
- **White:** `#FFFFFF`
- **Warm Off-White:** `#F7F3F2`
- **Dark Burgundy Text:** `#64152B`
- **Supporting Neutral Greys:** `#57534E`, `#78716C`, `#E7E2E0`

## Project Structure

```text
python_streamlit_dashboard/
├── app.py                # Main Streamlit entry point, sidebar filters & navigation
├── data_generator.py     # Simulated dataset generation & KPI calculation helpers
├── charts.py             # All 7 interactive Plotly visualizations
├── styles.py             # Custom Air India red-and-white glassmorphism CSS
├── pages_views.py        # Modular executive dashboard pages
├── requirements.txt      # Python packages needed to run the app
├── README.md             # Beginner setup instructions
└── assets/
    ├── air_india_hero_aircraft.jpg
    └── air_india_fleet_wing.jpg
```

## How to Run in VS Code

1. Open the `python_streamlit_dashboard` folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + ~` on Windows/Linux or `Cmd + ~` on macOS).
3. Create and activate a Python virtual environment:

   **Windows (PowerShell):**
   ```powershell
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   ```

   **macOS / Linux:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

4. Install the required Python libraries:
   ```bash
   pip install -r requirements.txt
   ```

5. Start the interactive dashboard:
   ```bash
   streamlit run app.py
   ```

6. Your browser will open automatically at `http://localhost:8501`.

## Dashboard Pages & Interactive Features

- **Executive Overview:** Hero aircraft banner, 6 headline KPI cards, monthly revenue trend, and top flight routes.
- **Revenue & Traffic:** Interactive revenue and passenger trend analysis with year-over-year comparison and summary table.
- **Routes & Fleet:** Top route rankings, aircraft performance comparison (load factor vs. fuel/utilization efficiency), and fleet summary table.
- **Delays & OTP:** Flight delay cause breakdown, on-time performance percentage by hub, and monthly delay minutes trend.
- **Customer Experience:** Passenger cabin class distribution (Economy, Premium Economy, Business, First Class) and satisfaction category ratings.
- **Global Filters:** Filter dynamically by Year, Route Type (Domestic / International), Hub Region, Cabin Class, and Aircraft Type, plus one-click CSV data export.
