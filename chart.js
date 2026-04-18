// Simulated apartments and cylinders
/*let apartments = [
    {name: "A101", cylinders: [
        {name: "Kitchen Cylinder", pressure: 60, gasLevel: 70, temperature: 25, valve: "Open"},
        {name: "Backup Cylinder", pressure: 50, gasLevel: 40, temperature: 24, valve: "Closed"}
    ]},
    {name: "A102", cylinders: [
        {name: "Kitchen Cylinder", pressure: 55, gasLevel: 65, temperature: 26, valve: "Open"},
        {name: "Backup Cylinder", pressure: 48, gasLevel: 50, temperature: 24, valve: "Closed"}
    ]}
];*/

/*let chartObjects = {}; // store chart instances

function renderCharts() {
    let container = document.getElementById("apartments");
    container.innerHTML = "";

    apartments.forEach(ap => {
        container.innerHTML += `<h3>Apartment: ${ap.name}</h3>
                                <canvas id="chart-${ap.name}" width="600" height="250"></canvas>`;

        let ctx = document.getElementById(`chart-${ap.name}`).getContext('2d');

        // Prepare data
        let labels = ap.cylinders.map(c => c.name);
        let gasLevels = ap.cylinders.map(c => c.gasLevel);
        let pressures = ap.cylinders.map(c => c.pressure);
        let temperatures = ap.cylinders.map(c => c.temperature);

        // Destroy previous chart if exists
        if(chartObjects[ap.name]) chartObjects[ap.name].destroy();

        chartObjects[ap.name] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Gas Level (%)',
                        data: gasLevels,
                        backgroundColor: 'rgba(54, 162, 235, 0.6)'
                    },
                    {
                        label: 'Pressure (PSI)',
                        data: pressures,
                        backgroundColor: 'rgba(255, 206, 86, 0.6)'
                    },
                    {
                        label: 'Temperature (°C)',
                        data: temperatures,
                        backgroundColor: 'rgba(255, 99, 132, 0.6)'
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {beginAtZero: true}
                }
            }
        });
    });
}

// Simulation update every 3 seconds
setInterval(() => {
    apartments.forEach(ap => {
        ap.cylinders.forEach(c => {
            c.pressure += Math.floor(Math.random() * 3 - 1);
            c.gasLevel -= Math.random() * 0.5;
            c.temperature += Math.floor(Math.random() * 2 - 1);
        });
    });
    renderCharts();
}, 3000);

renderCharts();*/
// Simulated apartment data
let apartments = [
    {name: "A101", gas: 70, temp: 25},
    {name: "A102", gas: 50, temp: 30},
    {name: "B201", gas: 30, temp: 35},
    {name: "C301", gas: 80, temp: 22}
];

// Risk calculation
function calculateRisk(gas, temp){
    if(temp > 35 || gas < 20) return 3; // High
    if(temp > 30 || gas < 40) return 2; // Medium
    return 1; // Low
}

// Prepare data
function getData(){
    let labels = apartments.map(a => a.name);
    let gasData = apartments.map(a => a.gas);
    let tempData = apartments.map(a => a.temp);
    let riskData = apartments.map(a => calculateRisk(a.gas, a.temp));

    return {labels, gasData, tempData, riskData};
}

let gasChart, tempChart, riskChart;

function renderCharts(){
    let data = getData();

    // Destroy old charts
    if(gasChart) gasChart.destroy();
    if(tempChart) tempChart.destroy();
    if(riskChart) riskChart.destroy();

    // Gas Chart
    gasChart = new Chart(document.getElementById("gasChart"), {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: "Gas Level (%)",
                data: data.gasData,
                backgroundColor: "blue"
            }]
        }
    });

    // Temperature Chart
    tempChart = new Chart(document.getElementById("tempChart"), {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: "Temperature (°C)",
                data: data.tempData,
                borderColor: "red",
                fill: false
            }]
        }
    });

    // Risk Chart
    riskChart = new Chart(document.getElementById("riskChart"), {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: "Risk Level (1=Low, 3=High)",
                data: data.riskData,
                backgroundColor: ["green", "yellow", "orange", "red"]
            }]
        }
    });
}

// Simulate live updates
setInterval(() => {
    apartments.forEach(a => {
        a.gas -= Math.random() * 2;
        a.temp += Math.random() * 2 - 1;
    });

    renderCharts();
}, 3000);

// Initial load
renderCharts();