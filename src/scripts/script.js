const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => tab.addEventListener("click", onTabClick));

// function onTabClick(e) {
//   // Deactivate all tabs
//   tabs.forEach((tab) => {
//     tab.children[0].classList.remove(
//       "border-softRed",
//       "border-b-4",
//       "md:border-b-0",
//       "md:border-b-4"
//     );
//   });

//   // Hide all panels
//   panels.forEach((panel) => panel.classList.add("hidden"));

//   // Activate a new tab and panel based on the target
//   e.target.classList.add(
//     "border-softRed",
//     "border-b-4",
//     "md:border-b-0",
//     "md:border-b-4"
//   );
//   const classString = e.target.getAttribute("data-target");
//   document
//     .getElementById("panels")
//     .getElementsByClassName(classString)[0]
//     .classList.remove("hidden");
// }

function onTabClick(e) {
  // Deactivate all tabs
  tabs.forEach((tab) => {
    tab.children[0].classList.remove(
      "border-softRed",
      "border-b-4",
      "md:border-b-0",
      "md:border-b-4"
    );
  });

  // Hide all panels
  panels.forEach((panel) => {
    panel.classList.remove(
      "opacity-100",
      "translate-y-0",
      "relative",
      "pointer-events-auto"
    );
    panel.classList.add(
      "opacity-0",
      "translate-y-4",
      "absolute",
      "pointer-events-none"
    );
  });

  // Activate clicked tab
  e.target.classList.add(
    "border-softRed",
    "border-b-4",
    "md:border-b-0",
    "md:border-b-4"
  );

  // Show correct panel
  const classString = e.target.getAttribute("data-target");
  const activePanel = document
    .getElementById("panels")
    .getElementsByClassName(classString)[0];

  activePanel.classList.remove(
    "opacity-0",
    "translate-y-4",
    "absolute",
    "pointer-events-none"
  );
  activePanel.classList.add(
    "opacity-100",
    "translate-y-0",
    "relative",
    "pointer-events-auto"
  );
}
