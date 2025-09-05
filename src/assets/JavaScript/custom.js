// JavaScript Document
$(document).ready(function () {

	let nav_container = $(".box-sticky");
	let nav = $(".navigation-bar");

	let top_spacing = 0;
	let waypoint_offset = 50;

	// hide #back-top first
	$("#back-top").hide();
	// fade in #back-top
	$(function () {
		$(window).scroll(function () {

			if ($(this).scrollTop() > 100) {
				// nav_container.css({ 'height':nav.outerHeight() });		
				nav.stop().addClass("sticky").css("top", -nav.outerHeight()).animate({ "top": top_spacing });
				$('#back-top').fadeIn();
			} else {
				// nav_container.css({ 'height':'auto' });
				nav.stop().removeClass("sticky").css("top", nav.outerHeight() + waypoint_offset).animate({ "top": "" });
				$('#back-top').fadeOut();
			}
		});
		// scroll body to 0px on click
		$('#back-top a').click(function () {
			$('body,html').animate({
				scrollTop: 0
			}, 800);
			return false;
		});
	});
});
jQuery(document).ready(function () {
	jQuery('.btn-search').click(function () {
		jQuery('.box-search .field-search').slideToggle('slow', function () { })
	});
	jQuery('.btn-close').click(function () {
		jQuery('.box-search .field-search').slideToggle('slow', function () { })
	});
	$(".tab-steps ul.nav-tabs > li.step2 > a").click(function () {
		$(".tab-steps ul.nav-tabs > li.step1 > a").addClass("active-step");
	});
	$(".tab-steps ul.nav-tabs > li.step3 a").click(function () {
		$(".tab-steps ul.nav-tabs > li.step2 > a").addClass("active-step");
	});
	$(".tab-steps ul.nav-tabs > li.step1 > a").click(function () {
		$(".tab-steps ul.nav-tabs > li > a").removeClass("active-step");
	});
});
$(document).ready(function () {
	$('[data-toggle="popover"]').popover();
});

$(document).ready(function () {
	$(".collapse-btn").click(function () {

		$(".row-column").toggleClass("menu-collapse");
	});
});


$(document).ready(function () {
	$(".btn-topedit").click(function () {
		$(".editfield").toggleClass("show-input");
	});
});



