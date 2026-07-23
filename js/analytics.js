// Analytics Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Simple chart placeholder - in production, use Chart.js or similar
    const clicksChart = document.getElementById('clicksChart');
    const deviceChart = document.getElementById('deviceChart');
    
    if (clicksChart) {
        const ctx = clicksChart.getContext('2d');
        // Draw a simple line chart placeholder
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 300);
        ctx.lineTo(50, 250);
        ctx.lineTo(100, 200);
        ctx.lineTo(150, 180);
        ctx.lineTo(200, 150);
        ctx.lineTo(250, 120);
        ctx.lineTo(300, 100);
        ctx.stroke();
    }
    
    if (deviceChart) {
        const ctx = deviceChart.getContext('2d');
        // Draw a simple pie chart placeholder
        const centerX = 100;
        const centerY = 100;
        const radius = 80;
        
        // Mobile (40%)
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2 * 0.4);
        ctx.closePath();
        ctx.fillStyle = '#0ea5e9';
        ctx.fill();
        
        // Desktop (35%)
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, Math.PI * 2 * 0.4, Math.PI * 2 * 0.75);
        ctx.closePath();
        ctx.fillStyle = '#10b981';
        ctx.fill();
        
        // Tablet (25%)
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, Math.PI * 2 * 0.75, Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
    }

    // Table sorting (same as dashboard)
    document.querySelectorAll('.table th.sortable').forEach(header => {
        header.addEventListener('click', () => {
            const table = header.closest('table');
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            const columnIndex = Array.from(header.parentElement.children).indexOf(header);
            const isAscending = header.classList.contains('asc');
            
            table.querySelectorAll('th').forEach(th => {
                th.classList.remove('asc', 'desc');
            });
            
            rows.sort((a, b) => {
                const aText = a.children[columnIndex].textContent.trim();
                const bText = b.children[columnIndex].textContent.trim();
                return isAscending 
                    ? bText.localeCompare(aText)
                    : aText.localeCompare(bText);
            });
            
            rows.forEach(row => tbody.appendChild(row));
            header.classList.add(isAscending ? 'desc' : 'asc');
        });
    });
});

