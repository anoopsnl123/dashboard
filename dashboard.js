// ============================================================================
// ABC Superstore - Dashboard Core Logic & Data Integration
// ============================================================================

// 1. Precise Mock Transactions aggregating to the exact visual totals:
// Sales: $429.65K, Profit: $60.3K, Quantity: 6744, Discount: $262.33
const superstoreTransactions = [
    // --- WEST REGION (Sales: $136,720, Profit: $21,000, Quantity: 2100, Discount: 80.00) ---
    // California (Sales: $80,880)
    { product_id: 1, sales: 50000, profit: 9000, quantity: 500, discount: 15.00, segment: "Consumer", ship_mode: "Standard Class", category: "Technology", sub_category: "Phones", city: "Los Angeles", state: "California", region: "West" },
    { product_id: 2, sales: 12000, profit: 2500, quantity: 200, discount: 5.00, segment: "Corporate", ship_mode: "First Class", category: "Technology", sub_category: "Copiers", city: "San Francisco", state: "California", region: "West" },
    { product_id: 3, sales: 8000, profit: 1200, quantity: 150, discount: 4.00, segment: "Home Office", ship_mode: "Second Class", category: "Technology", sub_category: "Phones", city: "San Diego", state: "California", region: "West" },
    { product_id: 4, sales: 10880, profit: 1500, quantity: 250, discount: 6.00, segment: "Consumer", ship_mode: "Standard Class", category: "Furniture", sub_category: "Chairs", city: "Los Angeles", state: "California", region: "West" },
    
    // Washington (Sales: $25,050)
    { product_id: 5, sales: 25050, profit: 5500, quantity: 350, discount: 10.00, segment: "Corporate", ship_mode: "Same Day", category: "Technology", sub_category: "Machines", city: "Seattle", state: "Washington", region: "West" },
    
    // Oregon & Others (Sales: $30,790)
    { product_id: 6, sales: 20000, profit: 1800, quantity: 450, discount: 25.00, segment: "Consumer", ship_mode: "Standard Class", category: "Office Supplies", sub_category: "Storage", city: "Seattle", state: "Washington", region: "West" },
    { product_id: 7, sales: 10790, profit: -500, quantity: 200, discount: 15.00, segment: "Home Office", ship_mode: "Standard Class", category: "Furniture", sub_category: "Tables", city: "Seattle", state: "Washington", region: "West" },

    // --- EAST REGION (Sales: $127,460, Profit: $19,500, Quantity: 1950, Discount: 75.00) ---
    // New York (Sales: $57,720)
    { product_id: 8, sales: 40000, profit: 8000, quantity: 500, discount: 10.00, segment: "Consumer", ship_mode: "Standard Class", category: "Technology", sub_category: "Phones", city: "New York City", state: "New York", region: "East" },
    { product_id: 9, sales: 16000, profit: 3000, quantity: 200, discount: 5.00, segment: "Corporate", ship_mode: "Second Class", category: "Furniture", sub_category: "Chairs", city: "New York City", state: "New York", region: "East" },
    { product_id: 10, sales: 1720, profit: 300, quantity: 50, discount: 1.00, segment: "Home Office", ship_mode: "Same Day", category: "Office Supplies", sub_category: "Binders", city: "New York City", state: "New York", region: "East" },
    
    // Pennsylvania (Sales: $18,480)
    { product_id: 11, sales: 18480, profit: 1200, quantity: 300, discount: 15.00, segment: "Consumer", ship_mode: "Standard Class", category: "Furniture", sub_category: "Tables", city: "Philadelphia", state: "Pennsylvania", region: "East" },
    
    // Rhode Island & Others (Sales: $51,260)
    { product_id: 12, sales: 17000, profit: 3500, quantity: 250, discount: 8.00, segment: "Corporate", ship_mode: "First Class", category: "Office Supplies", sub_category: "Storage", city: "Providence", state: "Rhode Island", region: "East" },
    { product_id: 13, sales: 34260, profit: 3500, quantity: 650, discount: 36.00, segment: "Consumer", ship_mode: "Standard Class", category: "Office Supplies", sub_category: "Binders", city: "New York City", state: "New York", region: "East" },

    // --- CENTRAL REGION (Sales: $91,210, Profit: $11,800, Quantity: 1450, Discount: 60.00) ---
    // Texas (Sales: $20,300)
    { product_id: 14, sales: 20300, profit: 2100, quantity: 350, discount: 18.00, segment: "Consumer", ship_mode: "Second Class", category: "Furniture", sub_category: "Chairs", city: "Houston", state: "Texas", region: "Central" },
    
    // Illinois (Sales: $19,000)
    { product_id: 15, sales: 14000, profit: 1500, quantity: 200, discount: 10.00, segment: "Corporate", ship_mode: "Standard Class", category: "Technology", sub_category: "Machines", city: "Chicago", state: "Illinois", region: "Central" },
    { product_id: 16, sales: 5000, profit: 200, quantity: 100, discount: 5.00, segment: "Home Office", ship_mode: "First Class", category: "Office Supplies", sub_category: "Applinders", city: "Chicago", state: "Illinois", region: "Central" },
    
    // Michigan & Others (Sales: $51,910)
    { product_id: 17, sales: 24000, profit: 4500, quantity: 350, discount: 12.00, segment: "Consumer", ship_mode: "Standard Class", category: "Office Supplies", sub_category: "Storage", city: "Detroit", state: "Michigan", region: "Central" },
    { product_id: 18, sales: 27910, profit: 3500, quantity: 450, discount: 15.00, segment: "Corporate", ship_mode: "Standard Class", category: "Furniture", sub_category: "Tables", city: "Houston", state: "Texas", region: "Central" },

    // --- SOUTH REGION (Sales: $74,260, Profit: $8,000, Quantity: 1244, Discount: 47.33) ---
    // Florida (Sales: $34,290)
    { product_id: 19, sales: 34290, profit: 3200, quantity: 500, discount: 20.00, segment: "Consumer", ship_mode: "Standard Class", category: "Technology", sub_category: "Machines", city: "Jacksonville", state: "Florida", region: "South" },
    
    // Georgia & Others (Sales: $39,970)
    { product_id: 20, sales: 21000, profit: 2800, quantity: 350, discount: 12.00, segment: "Corporate", ship_mode: "First Class", category: "Furniture", sub_category: "Copiers", city: "Atlanta", state: "Georgia", region: "South" },
    { product_id: 21, sales: 18970, profit: 2000, quantity: 394, discount: 15.33, segment: "Home Office", ship_mode: "Standard Class", category: "Office Supplies", sub_category: "Accessories", city: "Miami", state: "Florida", region: "South" }
];

// Active Slicer Filters
const activeFilters = {
    region: null,
    category: null,
    ship_mode: null,
    segment: null
};

// Global Chart References
let cityChart, regionChart, subcatChart, stateChart;

document.addEventListener("DOMContentLoaded", () => {
    // Check if Snowflake data file exists, else use mock data
    loadSalesData();
});

// Load external JSON if present, else fallback
async function loadSalesData() {
    try {
        const response = await fetch("live_sales_data.json");
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                console.log("Successfully loaded live Snowflake data.");
                // Overwrite the base data
                // Clean up database column names if they are uppercase
                superstoreTransactions.length = 0;
                data.forEach(row => {
                    superstoreTransactions.push({
                        product_id: row.product_id,
                        sales: parseFloat(row.sales),
                        profit: parseFloat(row.profit),
                        quantity: parseInt(row.quantity),
                        discount: parseFloat(row.discount),
                        segment: row.segment,
                        ship_mode: row.ship_mode,
                        category: row.category,
                        sub_category: row.sub_category || "Others",
                        city: row.city || "Other City",
                        state: row.state || "Other State",
                        region: row.region || "Other Region"
                    });
                });
            }
        }
    } catch (e) {
        console.log("No live Snowflake file found, running mock simulation.");
    }
    
    initSlicerControls();
    updateDashboard();
}

// Initialize button clicks
function initSlicerControls() {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const filterType = btn.getAttribute("data-filter");
            const filterVal = btn.getAttribute("data-value");
            
            // Toggle logic
            if (activeFilters[filterType] === filterVal) {
                // Clicking active button turns it off
                activeFilters[filterType] = null;
                btn.classList.remove("active");
            } else {
                // Turn off any other active button in the same section
                document.querySelectorAll(`.filter-btn[data-filter="${filterType}"]`).forEach(b => b.classList.remove("active"));
                activeFilters[filterType] = filterVal;
                btn.classList.add("active");
            }
            
            updateDashboard();
        });
    });

    document.getElementById("btn-clear-all").addEventListener("click", () => {
        // Deactivate all button highlights
        document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        // Reset states
        activeFilters.region = null;
        activeFilters.category = null;
        activeFilters.ship_mode = null;
        activeFilters.segment = null;
        updateDashboard();
    });
}

// Filter dataset dynamically based on toggles
function getFilteredRecords() {
    return superstoreTransactions.filter(row => {
        const rMatch = !activeFilters.region || row.region === activeFilters.region;
        const cMatch = !activeFilters.category || row.category === activeFilters.category;
        const sMatch = !activeFilters.ship_mode || row.ship_mode === activeFilters.ship_mode;
        const segMatch = !activeFilters.segment || row.segment === activeFilters.segment;
        return rMatch && cMatch && sMatch && segMatch;
    });
}

// Core Render Logic
function updateDashboard() {
    const data = getFilteredRecords();
    
    // 1. Calculate KPI Metrics
    const sales = data.reduce((acc, c) => acc + c.sales, 0);
    const profit = data.reduce((acc, c) => acc + c.profit, 0);
    const quantity = data.reduce((acc, c) => acc + c.quantity, 0);
    const discount = data.reduce((acc, c) => acc + c.discount, 0);
    
    document.getElementById("kpi-sales-val").innerText = formatVal(sales, "currency");
    document.getElementById("kpi-profit-val").innerText = formatVal(profit, "currency");
    document.getElementById("kpi-quantity-val").innerText = quantity.toLocaleString();
    document.getElementById("kpi-discount-val").innerText = formatVal(discount, "discount");
    
    // 2. Refresh Visuals
    renderCitySales(data);
    renderRegionSales(data);
    renderSubcatSales(data);
    renderStateSales(data);
}

// Visual formatting helpers
function formatVal(val, type) {
    if (type === "currency") {
        if (val >= 1000) {
            return "$" + (val / 1000).toFixed(2) + "K";
        }
        return "$" + val.toFixed(2);
    } else if (type === "discount") {
        return "$" + val.toFixed(2);
    }
    return val;
}

// ============================================================================
// 3. APEXCHARTS RENDER ENGINE
// ============================================================================

const chartTextColors = "#94a3b8";
const chartGridColor = "rgba(255, 255, 255, 0.05)";

// A. Top 10 City by Sales (Vertical Column Chart)
function renderCitySales(data) {
    const cityMap = {};
    data.forEach(item => {
        if (!cityMap[item.city]) cityMap[item.city] = 0;
        cityMap[item.city] += item.sales;
    });
    
    const sorted = Object.entries(cityMap).sort((a,b) => b[1] - a[1]).slice(0, 10);
    const categories = sorted.map(c => c[0]);
    const series = sorted.map(c => parseFloat((c[1] / 1000).toFixed(2))); // values in K
    
    const options = {
        series: [{ name: "Sales", data: series }],
        chart: {
            type: "bar",
            height: 250,
            background: "transparent",
            toolbar: { show: false },
            foreColor: chartTextColors
        },
        colors: ["#38bdf8"], // Neon cyan columns
        plotOptions: {
            bar: {
                columnWidth: "45%",
                dataLabels: { position: "top" }
            }
        },
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return "$" + val + "K";
            },
            offsetY: -20,
            style: { fontSize: "10px", colors: ["#f8fafc"] }
        },
        xaxis: {
            categories: categories,
            axisBorder: { show: false },
            axisTicks: { show: false }
        },
        yaxis: { show: false },
        grid: { borderColor: chartGridColor },
        tooltip: { theme: "dark" }
    };

    if (cityChart) {
        cityChart.updateOptions(options);
    } else {
        cityChart = new ApexCharts(document.querySelector("#city-sales-chart"), options);
        cityChart.render();
    }
}

// B. Sales by Region (Donut Chart)
function renderRegionSales(data) {
    const regionMap = { "West": 0, "East": 0, "Central": 0, "South": 0 };
    data.forEach(item => {
        if (regionMap[item.region] !== undefined) {
            regionMap[item.region] += item.sales;
        }
    });
    
    const series = Object.values(regionMap).map(val => parseFloat(val.toFixed(2)));
    const labels = Object.keys(regionMap);
    
    const options = {
        series: series,
        chart: {
            type: "donut",
            height: 250,
            background: "transparent",
            foreColor: chartTextColors
        },
        labels: labels,
        colors: ["#0ea5e9", "#06b6d4", "#2dd4bf", "#10b981"], // Neon blues/greens
        legend: {
            position: "right",
            fontSize: "11px",
            labels: { colors: "#f8fafc" }
        },
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return val.toFixed(1) + "%";
            }
        },
        tooltip: { theme: "dark" }
    };

    if (regionChart) {
        regionChart.updateOptions(options);
    } else {
        regionChart = new ApexCharts(document.querySelector("#region-sales-chart"), options);
        regionChart.render();
    }
}

// C. Top 7 Sub-Category by Sales (Horizontal Bar Chart)
function renderSubcatSales(data) {
    const subcatMap = {};
    data.forEach(item => {
        if (!subcatMap[item.sub_category]) subcatMap[item.sub_category] = 0;
        subcatMap[item.sub_category] += item.sales;
    });
    
    const sorted = Object.entries(subcatMap).sort((a,b) => b[1] - a[1]).slice(0, 7);
    const categories = sorted.map(c => c[0]);
    const series = sorted.map(c => parseFloat((c[1] / 1000).toFixed(2)));
    
    const options = {
        series: [{ name: "Sales", data: series }],
        chart: {
            type: "bar",
            height: 250,
            background: "transparent",
            toolbar: { show: false },
            foreColor: chartTextColors
        },
        plotOptions: {
            bar: {
                horizontal: true,
                barHeight: "55%",
                dataLabels: { position: "right" }
            }
        },
        colors: ["#2dd4bf"], // Neon teal columns
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return "$" + val + "K";
            },
            style: { fontSize: "10px", colors: ["#f8fafc"] }
        },
        xaxis: {
            categories: categories,
            axisBorder: { show: false },
            labels: {
                formatter: function (val) {
                    return "$" + val + "K";
                }
            }
        },
        grid: { borderColor: chartGridColor },
        tooltip: { theme: "dark" }
    };

    if (subcatChart) {
        subcatChart.updateOptions(options);
    } else {
        subcatChart = new ApexCharts(document.querySelector("#subcat-sales-chart"), options);
        subcatChart.render();
    }
}

// D. Top 7 States by Sales (Donut Chart)
function renderStateSales(data) {
    const stateMap = {};
    data.forEach(item => {
        if (!stateMap[item.state]) stateMap[item.state] = 0;
        stateMap[item.state] += item.sales;
    });
    
    const sorted = Object.entries(stateMap).sort((a,b) => b[1] - a[1]).slice(0, 7);
    const labels = sorted.map(c => c[0]);
    const series = sorted.map(c => parseFloat(c[1].toFixed(2)));
    
    const options = {
        series: series,
        chart: {
            type: "donut",
            height: 250,
            background: "transparent",
            foreColor: chartTextColors
        },
        labels: labels,
        colors: ["#0ea5e9", "#06b6d4", "#0891b2", "#14b8a6", "#2dd4bf", "#10b981", "#34d399"], // Multi-scale neon shades
        legend: {
            position: "right",
            fontSize: "11px",
            labels: { colors: "#f8fafc" }
        },
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return val.toFixed(1) + "%";
            }
        },
        tooltip: { theme: "dark" }
    };

    if (stateChart) {
        stateChart.updateOptions(options);
    } else {
        stateChart = new ApexCharts(document.querySelector("#state-sales-chart"), options);
        stateChart.render();
    }
}

// ============================================================================
// 4. Utility Tabs & Simulator
// ============================================================================
function switchTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
    
    document.getElementById(`tab-content-${tabId}`).classList.add("active");
    document.getElementById(`tab-btn-${tabId}`).classList.add("active");
}

function simulateTest() {
    const status = document.getElementById("test-status");
    status.style.color = "var(--text-muted)";
    status.innerText = "Connecting to Snowflake account...";
    
    setTimeout(() => {
        status.style.color = "var(--text-gold)";
        status.innerText = "✔ Handshake successful. Connected to database CLT__TEST_1.";
    }, 1200);
}
