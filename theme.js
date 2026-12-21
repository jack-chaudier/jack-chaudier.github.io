/* Light and dark theme. Loaded in <head> so a saved choice applies before first paint. */
(function () {
    var root = document.documentElement;
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var system = matchMedia("(prefers-color-scheme: dark)");
    var saved = null;

    try {
        saved = localStorage.getItem("theme");
    } catch (e) {}
    if (saved !== "light" && saved !== "dark") saved = null;

    /* No saved choice means follow the system, which the stylesheet does unaided. */
    function apply() {
        if (saved) root.setAttribute("data-theme", saved);
        else root.removeAttribute("data-theme");
        metas[0].content = saved === "dark" ? "#111111" : "#ffffff";
        metas[1].content = saved === "light" ? "#ffffff" : "#111111";
    }

    apply();

    document.addEventListener("DOMContentLoaded", function () {
        var button = document.getElementById("theme");

        function other() {
            return (saved || (system.matches ? "dark" : "light")) === "dark" ? "light" : "dark";
        }

        function label() {
            var next = other();
            button.textContent = next === "dark" ? "Dark" : "Light";
            button.setAttribute("aria-label", "Switch to " + next + " theme");
        }

        button.addEventListener("click", function () {
            var next = other();
            /* Choosing what the system already prefers clears the override. */
            saved = next === (system.matches ? "dark" : "light") ? null : next;
            try {
                if (saved) localStorage.setItem("theme", saved);
                else localStorage.removeItem("theme");
            } catch (e) {}
            apply();
            label();
        });

        system.addEventListener("change", label);
        label();
        button.hidden = false;
    });
})();
