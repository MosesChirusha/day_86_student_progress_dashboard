# Student Progress Dashboard (Canvas API)

**Problem:** Standard report cards are static and fail to show parents the "shape" of a student's learning profile or their improvement over time.

**Solution:** An interactive dashboard that uses the **HTML5 Canvas API** to render real-time visualizations.

### Features
- **Radar Chart:** Visualizes subject competency across multiple axes, making it easy to spot strengths and weaknesses.
- **Trend Line:** Tracks performance over the semester to highlight growth.
- **Dynamic GPA:** Recalculates automatically as grades are adjusted.

### Technical Implementation
- **Low Footprint:** No heavy charting libraries (like Chart.js). All drawing logic is handled natively via `getContext('2d')`.
- **Responsive:** CSS Grid layout ensures usability on tablets used by teachers during conferences.