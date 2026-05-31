(function () {
	function revealCurrentInboxRow() {
		var row = document.querySelector(".inbox-list-pane .inbox-row-selected");
		if (!row) {
			return;
		}

		var container = row.closest(".inbox-table-container");
		if (!container) {
			return;
		}

		var header = container.querySelector("thead");
		var headerHeight = header ? header.offsetHeight : 0;
		var rowTop = row.offsetTop;
		var rowBottom = rowTop + row.offsetHeight;
		var visibleTop = container.scrollTop + headerHeight;
		var visibleBottom = container.scrollTop + container.clientHeight;

		if (rowTop >= visibleTop && rowBottom <= visibleBottom) {
			return;
		}

		var availableHeight = container.clientHeight - headerHeight - row.offsetHeight;
		container.scrollTop = Math.max(0, rowTop - headerHeight - Math.floor(availableHeight / 2));
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", revealCurrentInboxRow);
	} else {
		revealCurrentInboxRow();
	}
})();
