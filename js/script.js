const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let scrollPosition = 0;

function getSlideWidth() {
	const slide = track.querySelector(".slide");
	return slide ? slide.offsetWidth : 300; // fallback
}

function getMaxScroll() {
	return track.scrollWidth - track.parentElement.offsetWidth;
}

prevBtn.addEventListener("click", () => {
	const slideWidth = getSlideWidth();
	scrollPosition = Math.max(scrollPosition - slideWidth, 0);
	track.style.transform = `translateX(-${scrollPosition}px)`;
});

nextBtn.addEventListener("click", () => {
	const slideWidth = getSlideWidth();
	const maxScroll = getMaxScroll();
	scrollPosition = Math.min(scrollPosition + slideWidth, maxScroll);
	track.style.transform = `translateX(-${scrollPosition}px)`;
});

// Optional: Reset scroll position on window resize to recalculate properly
window.addEventListener("resize", () => {
	scrollPosition = 0;
	track.style.transform = `translateX(0px)`;
});





let lines = 1;
let currentTooltip = null;
function incrementLines() {
	if (lines < 10) {
		lines++;
		document.getElementById('lineCount').textContent = lines;
	}
}

function decrementLines() {
	if (lines > 1) {
		lines--;
		document.getElementById('lineCount').textContent = lines;
	}
}

function toggleTooltip(event) {
	event.stopPropagation();
	const tooltip = event.target.nextElementSibling;

	// Close any open tooltip
	if (currentTooltip && currentTooltip !== tooltip) {
		currentTooltip.style.display = 'none';
	}

	// Toggle current tooltip
	if (tooltip.style.display === 'block') {
		tooltip.style.display = 'none';
		currentTooltip = null;
	} else {
		tooltip.style.display = 'block';
		currentTooltip = tooltip;
	}
}

// Close tooltip when clicking outside
document.addEventListener('click', function (event) {
	if (currentTooltip && !event.target.classList.contains('discount-method')) {
		currentTooltip.style.display = 'none';
		currentTooltip = null;
	}
});

function toggleAccordion(button) {
	const content = button.nextElementSibling;
	const isActive = button.classList.contains('active');

	// Close all accordions
	document.querySelectorAll('.accordion-button').forEach(btn => {
		btn.classList.remove('active');
		btn.nextElementSibling.classList.remove('show');
	});

	// Open clicked accordion if it was closed
	if (!isActive) {
		button.classList.add('active');
		content.classList.add('show');
	}
}

//device list page start
document.querySelectorAll(".toggle-btn").forEach((btn) => {
	btn.addEventListener("click", () => {
		const extra = btn.previousElementSibling; // the div above button
		if (extra.classList.contains("d-none")) {
			extra.classList.remove("d-none");
			btn.innerHTML = '<i class="fa fa-minus"></i> Show less';
		} else {
			extra.classList.add("d-none");
			btn.innerHTML = '<i class="fa fa-plus"></i> Show more';
		}
	});
});//device list close

// Cart page script show price details one

function togglePriceOne() {
	const showPricedetails = document.getElementById('pricingDetailsContentOne');
	const btn = document.getElementById('togglePriceBtnOne');

	if (showPricedetails.style.display === 'none' || showPricedetails.style.display === '') {
		showPricedetails.style.display = 'block';
		btn.innerHTML = 'Hide price details <i class="fa fa-chevron-up"></i>';
	} else {
		showPricedetails.style.display = 'none';
		btn.innerHTML = 'Show price details <i class="fa fa-chevron-down"></i>';
	}
}

// Cart page script show price details two

function togglePriceTwo() {
	const showPricedetails2 = document.getElementById('pricingDetailsContentTwo');
	const btn = document.getElementById('togglePriceBtnTwo');

	if (showPricedetails2.style.display === 'none' || showPricedetails2.style.display === '') {
		showPricedetails2.style.display = 'block';
		btn.innerHTML = 'Hide Price Details <i class="fa fa-chevron-up"></i>';
	} else {
		showPricedetails2.style.display = 'none';
		btn.innerHTML = 'Show Price Details <i class="fa fa-chevron-down"></i>';
	}
}

// Trigger modal when user clicks on paragraph or icon
document.getElementById('promoTrigger').addEventListener('click', function () {
	const promoModal = new bootstrap.Modal(document.getElementById('promoModal'));
	promoModal.show();
});







