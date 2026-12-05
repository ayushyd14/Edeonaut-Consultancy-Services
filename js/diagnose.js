// Tells you on screen why incoming messages are not appearing.
(() => {
    const problems = [];

    if (typeof INCOMING === "undefined") {
        problems.push("js/messages.js did not load. Check the file exists in the js folder and has no errors (open the Console), then hard refresh with Ctrl+F5.");
    } else if (!INCOMING.employee || !INCOMING.group || !INCOMING.investor) {
        problems.push("js/messages.js is missing one of the lists: employee, group, investor.");
    }

    const others = employees.filter(p => !isSelf(p)).length + investors.length;
    if (others === 0) {
        problems.push("Nobody else exists yet. Messages only come from other people, so add more employees (Employee Database) or investors (Investors page).");
    }

    console.log("[chat] other people: " + others +
        ", message lists: " + (typeof INCOMING === "undefined" ? "NOT LOADED" : Object.keys(INCOMING).join(", ")));

    if (problems.length === 0) return;

    const toast = document.createElement("div");
    toast.className = "toast";

    const head = document.createElement("div");
    head.className = "toast-head";

    const icon = document.createElement("span");
    icon.className = "avatar tile";
    icon.style.backgroundColor = "#d93025";
    icon.textContent = "!";

    const title = document.createElement("div");
    title.className = "toast-name";
    title.textContent = "Incoming messages are off";

    const close = document.createElement("button");
    close.type = "button";
    close.className = "toast-close";
    close.textContent = "\u00D7";
    close.addEventListener("click", () => toast.remove());

    head.append(icon, title, close);

    const body = document.createElement("div");
    body.className = "toast-text";
    body.style.display = "block";
    body.style.webkitLineClamp = "unset";
    body.textContent = problems.join(" ");

    toast.append(head, body);
    document.getElementById("toastStack").appendChild(toast);
})();