(function () {
	function bindCopyButtons() {
		var buttons = document.querySelectorAll("[data-copy-target]");

		for (var i = 0; i < buttons.length; i++) {
			buttons[i].addEventListener("click", function () {
				var target = document.getElementById(this.getAttribute("data-copy-target"));
				var text = target ? target.textContent.trim() : "";

				if (!text || !navigator.clipboard) {
					return;
				}

				var button = this;
				var originalText = button.textContent;

				navigator.clipboard.writeText(text).then(function () {
					button.textContent = "Copied";
					window.setTimeout(function () {
						button.textContent = originalText;
					}, 1800);
				});
			});
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", bindCopyButtons);
	} else {
		bindCopyButtons();
	}
})();
