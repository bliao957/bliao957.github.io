// Contact form: builds a mailto: link from the form and opens the visitor's
// email app with the message already written. Nothing is sent to any server.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var note = document.getElementById("form-note");
  var to = form.getAttribute("data-to");

  function showNote(html) {
    note.innerHTML = html;
    note.hidden = false;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Use the browser's built-in checks and point at the first problem.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // form.elements avoids clashing with the form's own "name" property.
    var fields = form.elements;
    var name = fields["name"].value.trim();
    var email = fields["email"].value.trim();
    var subject = fields["subject"].value.trim() || "Hello from your website";
    var message = fields["message"].value.trim();

    var body =
      message +
      "\n\n—\n" +
      name + "\n" +
      email + "\n" +
      "(Sent from the contact form on your website)";

    var href =
      "mailto:" + to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = href;

    showNote(
      "<p><strong>Your email app should be opening now</strong> with your message ready to send. " +
      "Check it over and press send.</p>" +
      "<p>Nothing happened? You might not have an email app set up. Email me directly at " +
      '<a href="mailto:' + escapeHtml(to) + '">' + escapeHtml(to) + "</a>" +
      '<button type="button" class="copy-btn" data-copy="' + escapeHtml(to) + '">Copy address</button></p>'
    );
  });

  note.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-copy]");
    if (!btn || !navigator.clipboard) return;
    navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () {
      btn.textContent = "Copied!";
    });
  });
})();
