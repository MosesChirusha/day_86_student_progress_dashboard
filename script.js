function updateCharts() {
    const subjects = {
        Math: document.getElementById('math').value,
        Science: document.getElementById('science').value,
        English: document.getElementById('english').value,
        History: document.getElementById('history').value
    };

    drawRadar('radarChart', Object.values(subjects));
    drawLineTrend('lineChart');
    calculateGPA(Object.values(subjects));
}

function drawRadar(canvasId, values) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 150;
    const sides = values.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Background Circles
    ctx.strokeStyle = '#e0e0e0';
    for (let r = 1; r <= 5; r++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, (radius / 5) * r, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Draw Data Shape
    ctx.beginPath();
    ctx.fillStyle = 'rgba(63, 81, 181, 0.5)';
    ctx.strokeStyle = '#3f51b5';
    
    values.forEach((val, i) => {
        const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
        const x = centerX + (radius * val / 100) * Math.cos(angle);
        const y = centerY + (radius * val / 100) * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });

    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

function drawLineTrend(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const data = [70, 75, 72, 85, 88, 92]; // Mock historical data
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.strokeStyle = '#ff4081';
    ctx.lineWidth = 3;

    data.forEach((val, i) => {
        const x = (canvas.width / (data.length - 1)) * i;
        const y = canvas.height - (val * 1.5);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        
        // Draw points
        ctx.arc(x, y, 2, 0, Math.PI * 2);
    });
    ctx.stroke();
}

function calculateGPA(scores) {
    const avg = scores.reduce((a, b) => Number(a) + Number(b)) / scores.length;
    const gpa = (avg / 25).toFixed(1); // Rough conversion to 4.0 scale
    document.getElementById('gpa-val').innerText = gpa;
}

// Initial Load
window.onload = updateCharts;