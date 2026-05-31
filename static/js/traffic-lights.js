(function () {
	function bindTrafficLights() {
		var lights = document.querySelectorAll(".traffic-light[data-traffic-message]");

		for (var i = 0; i < lights.length; i++) {
			lights[i].addEventListener("click", function () {
				alert(this.getAttribute("data-traffic-message"));
			});
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", bindTrafficLights);
	} else {
		bindTrafficLights();
	}
})();
