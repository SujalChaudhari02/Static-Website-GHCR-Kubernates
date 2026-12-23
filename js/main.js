$(document).ready(function() {

    $(window).scroll(function() {
        if ($(this).scrollTop() > 10) {
            $('.top-navbar').addClass('scrolled');
        } else {
            $('.top-navbar').removeClass('scrolled');
        }
    });

    $('#mobileMenuBtn').on('click', function() {
        $('.nav-center, #mobileOverlay').addClass('active');
        $('body').css('overflow', 'hidden');
    });

    $('#mobileOverlay, #closeMenuBtn').on('click', function() {
        $('.nav-center, #mobileOverlay').removeClass('active');
        $('body').css('overflow', '');
    });

    $('.nav-center > li > span').on('click', function(e) {
        if ($(window).width() <= 991) {
            e.preventDefault();
            $(this).next('.nav-dropdown').slideToggle(200);
            $(this).find('.nav-chevron').toggleClass('bi-chevron-down bi-chevron-up');
        }
    });

    window.showToast = function(msg, icon) {
        icon = icon || 'ℹ️';
        var toast = $('<div class="toast-msg">' + icon + ' <span>' + msg + '</span></div>');
        $('body').append(toast);

        setTimeout(function() {
            toast.addClass('show');
        }, 50);

        setTimeout(function() {
            toast.removeClass('show');
            setTimeout(function() {
                toast.remove();
            }, 300);
        }, 2800);
    };

});
