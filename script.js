function addMinutes(date, minutes) {
    return new Date(date.getTime() + minutes * 60000);
}

function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

function generateSchedule() {
    const wakeUpTimeInput = document.getElementById('wakeUpTime').value;
    if (!wakeUpTimeInput) {
        alert("Please enter a wake-up time.");
        return;
    }

    const [wakeUpHours, wakeUpMinutes] = wakeUpTimeInput.split(':').map(Number);
    const today = new Date();
    let currentTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), wakeUpHours, wakeUpMinutes);

    const scheduleOutput = document.getElementById('scheduleOutput');
    scheduleOutput.innerHTML = '';

    const scheduleData = [
        { name: "Wake up & Breakfast", duration: 30, description: "Get ready for the day." },
        { name: "Lecture 1", duration: 120, description: "First pre-recorded lecture." },
        { name: "Break", duration: 30, description: "Short break to relax and stretch." },
        { name: "Lecture 2", duration: 120, description: "Second pre-recorded lecture." },
        { name: "Lunch Break", duration: 60, description: "A proper meal away from your desk." },
        { name: "Problem Set 1", duration: 90, description: "Work on the first set of 25 questions." },
        { name: "Gym Time", duration: 120, description: "Exercise and travel to/from the gym." },
        { name: "Dinner & Relaxation", duration: 60, description: "Recharge with a good meal." },
        { name: "Lecture 3", duration: 120, description: "Third pre-recorded lecture." },
        { name: "Problem Sets 2 & 3", duration: 120, description: "Tackle the last two problem sets." },
        { name: "Wind-down Time", duration: 60, description: "Relax and prepare for bed." }
    ];

    let gymTimeEncountered = false;

    scheduleData.forEach(item => {
        if (item.name === "Gym Time") {
            const gymStartTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 16, 0);
            const gymEndTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 18, 0);

            const scheduleItemDiv = document.createElement('div');
            scheduleItemDiv.className = 'schedule-item';
            scheduleItemDiv.innerHTML = `
                <h3>${item.name}</h3>
                <p>${formatTime(gymStartTime)} - ${formatTime(gymEndTime)}: ${item.description}</p>
            `;
            scheduleOutput.appendChild(scheduleItemDiv);
            
            currentTime = gymEndTime; // Set the current time to 6 PM for the next calculation
            gymTimeEncountered = true;
        } else {
            const startTime = formatTime(currentTime);
            const endTime = formatTime(addMinutes(currentTime, item.duration));
            
            // Skip "Problem Set 1" if it would overlap with gym time
            if (item.name === "Problem Set 1" && endTime > "16:00" && !gymTimeEncountered) {
                // You can add logic here to inform the user or adjust the schedule
                // For now, we'll just skip it.
            } else {
                const scheduleItemDiv = document.createElement('div');
                scheduleItemDiv.className = 'schedule-item';
                scheduleItemDiv.innerHTML = `
                    <h3>${item.name}</h3>
                    <p>${startTime} - ${endTime}: ${item.description}</p>
                `;
                scheduleOutput.appendChild(scheduleItemDiv);
            }
            currentTime = addMinutes(currentTime, item.duration);
        }
    });
}