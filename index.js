// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const cycleBtn = document.getElementById("cycleBtn");
  const toggleThemeBtn = document.getElementById("toggleThemeBtn");
  const hypothesisList = document.getElementById("hypothesisList");
  const progressBar = document.getElementById("progressBar");

  // Make Relationships section clickable from nav
  const relationshipLink = document.querySelector('a[href="#relationships"]');
  const relationshipSection = document.getElementById("relationships");

  let items = [];
  let idx = 0;

  // Hypothesis highlight cycle
  if (hypothesisList) {
    items = Array.from(hypothesisList.querySelectorAll(".hypothesis-item"));

    function setActive(newIdx) {
      items.forEach((el, i) => {
        el.classList.toggle("active", i === newIdx);
      });

      const pct = ((newIdx + 1) / items.length) * 100;
      if (progressBar) {
        progressBar.style.width = `${pct}%`;
      }
    }

    if (cycleBtn && items.length > 0) {
      cycleBtn.addEventListener("click", () => {
        idx = (idx + 1) % items.length;
        setActive(idx);
      });
    }

    // Initialize
    if (items.length > 0) setActive(0);
  }

  // Theme toggle
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });
  }

  // Nav click highlight for Relationships section 
  if (relationshipLink && relationshipSection) {
    relationshipLink.addEventListener("click", () => {
      relationshipSection.classList.remove("active-section");
      void relationshipSection.offsetWidth; // restart animation
      relationshipSection.classList.add("active-section");

      setTimeout(() => {
        relationshipSection.classList.remove("active-section");
      }, 1500);
    });
  }

  // Hypothesis buttons -> jump to specific relationship graphs
  const jumpBtns = document.querySelectorAll(".jump-btn");

  jumpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });

      targetEl.classList.remove("active-section");
      void targetEl.offsetWidth; // restart animation
      targetEl.classList.add("active-section");

      setTimeout(() => {
        targetEl.classList.remove("active-section");
      }, 1500);
    });
  });
});
