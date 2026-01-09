document.addEventListener("DOMContentLoaded", () => {
  const pillNameInput = document.getElementById("pillName");
  const pillTimeInput = document.getElementById("pillTime");
  const addReminderBtn = document.getElementById("addReminderBtn");
  const reminderList = document.getElementById("reminderList");

  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

  const saveReminders = () => {
    localStorage.setItem("reminders", JSON.stringify(reminders));
  };

  const renderReminders = () => {
    reminderList.innerHTML = "";
    reminders.forEach((reminder, index) => {
      const li = document.createElement("li");
      li.classList.add("reminder-item");
      li.innerHTML = `
        <strong>${reminder.name}</strong> - ${reminder.time}
        <br><span class="countdown" id="countdown-${index}"></span>
        <button class="delete-btn" onclick="deleteReminder(${index})">×</button>
      `;
      reminderList.appendChild(li);
      updateCountdown(index, reminder.time);
    });
  };

  const updateCountdown = (index, time) => {
    const countdownEl = document.getElementById(`countdown-${index}`);
    if (!countdownEl) return;

    setInterval(() => {
      const now = new Date();
      const [hours, minutes] = time.split(":");
      const target = new Date();
      target.setHours(hours, minutes, 0, 0);

      let diff = target - now;
      if (diff < 0) diff += 24 * 60 * 60 * 1000; // next day

      const hrs = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      countdownEl.textContent = `Next dose in ${hrs}h ${mins}m ${secs}s`;
    }, 1000);
  };

  addReminderBtn.addEventListener("click", () => {
    const name = pillNameInput.value.trim();
    const time = pillTimeInput.value;
    if (!name || !time) return alert("Please enter pill name and time!");

    reminders.push({ name, time });
    saveReminders();
    renderReminders();

    pillNameInput.value = "";
    pillTimeInput.value = "";
  });

  window.deleteReminder = (index) => {
    reminders.splice(index, 1);
    saveReminders();
    renderReminders();
  };

  renderReminders();
});
