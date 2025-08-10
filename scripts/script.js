$(function () {

    // Карусель блок 6.
    // Инициализируем слайдер
    $('.block6__carousel_slick').slick({
        dots: false,
        infinite: true,
        speed: 500,
        fade: true,
        cssEase: 'linear',
        prevArrow: '.button__left',
        nextArrow: '.button__right'
    });

// Устанавливаем изображение при загрузке страницы
    let currentSlideIndex = 0;
    $('.block6__image .block6__img').addClass('none').eq(currentSlideIndex).removeClass('none');

// Отслеживаем клик по стрелкам и синхронизируем изображения
    $('.button__left, .button__right').on('click', function () {
        const slick = $('.block6__carousel_slick').slick('getSlick');
        let nextIndex;

        if ($(this).hasClass('button__left')) {
            nextIndex = (slick.currentSlide - 1 + slick.slideCount) % slick.slideCount;
        } else {
            nextIndex = (slick.currentSlide + 1) % slick.slideCount;
        }

        $('.block6__image .block6__img').addClass('none').eq(nextIndex).removeClass('none');
    });

    // Карусель блок 7.
    $('.block7__carousel_slick').slick({
        dots: false,
        infinite: true,
        speed: 500,
        fade: true,
        cssEase: 'linear',
        prevArrow: '.button__left_block7',
        nextArrow: '.button__right_block7'
    });

    // Карусель блок 8 адаптивная.

    function initSlider() {
        const isDesktop = $(window).width() > 768;

        if (isDesktop) {
            $('.carousel__slick_mini').each(function () {
                if ($(this).hasClass('slick-initialized')) {
                    $(this).slick('unslick');
                }
            });

            if (!$('.carousel__slick_big').hasClass('slick-initialized')) {
                $('.carousel__slick_big').slick({
                    dots: true,
                    infinite: true,
                    speed: 500,
                    fade: true,
                    cssEase: 'linear',
                    prevArrow: '.slick-prev',
                    nextArrow: '.slick-next'
                });
            }

        } else {
            if ($('.carousel__slick_big').hasClass('slick-initialized')) {
                $('.carousel__slick_big').slick('unslick');
            }

            $('.carousel__slick_mini').each(function () {
                if (!$(this).hasClass('slick-initialized')) {
                    $(this).slick({
                        dots: true,
                        infinite: true,
                        speed: 300,
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        prevArrow: '.slick-prev',
                        nextArrow: '.slick-next'
                    });
                }
            });
        }
    }

    initSlider();
    $(window).on('resize', initSlider);

    // magnificPopup
    $('.popup__img, .popup__img_mini').magnificPopup({
        type: 'image',
        zoom: {
            enabled: true,
            duration: 500,
            easing: 'ease-in-out',
        }
    });

    // Отключаем переход по ссылке, но не запускаем попап
    $('.popup__img, .popup__img_mini').on('click', function (e) {
        e.preventDefault();
    });

    // Бургер-меню.

    $('#burger').on('click', function () {
        $('#menu').addClass('open');
    });

    $('#menu *').on('click', function () {
        $('#menu').removeClass('open');
    });

    // Плавный переход.
    const scrollToBlock = (selector) => {
        $('html, body').animate({
            scrollTop: $(selector).offset().top
        }, 800);
    };

    $('.menu__item').eq(0).on('click', () => scrollToBlock('.block2'));
    $('.menu__item').eq(1).on('click', () => scrollToBlock('.block6'));
    $('.menu__item').eq(2).on('click', () => scrollToBlock('.block7'));
    $('.menu__item').eq(3).on('click', () => scrollToBlock('.block8'));
    $('.main__button_reserve').on('click', () => scrollToBlock('.block9'));
    $('.button__play_first').eq(0).on('click', () => scrollToBlock('.block5'));

    // Блок с видео.
    $('.block5').on('click', function () {
        $('.block5__image').css({'opacity': '0', 'height': 'unset', 'margin-bottom': '35%'});
        $('.button__play').hide();
        $('.block5__video').css({'display': 'block', 'z-index': '5'});

        if (player && typeof player.playVideo === 'function') {
            player.playVideo();
        }
    });

    // Валидация и отправка формы.
    $('.request__button').on('click', () => {
        const inputName = $('.base__input').eq(0);
        const inputPhone = $('.base__input').eq(1);
        let hasError = false;

        $('.input__error').hide();
        $('input').css('border-color', 'white');

        if (!inputName.val()) {
            inputName.css('border-color', 'red').next().show();
            hasError = true;
        }

        if (!inputPhone.val()) {
            inputPhone.css('border-color', 'red').next().show();
            hasError = true;
        }

        if (!hasError) {
            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {name: inputName.val(), phone: inputPhone.val()}
            }).done((msg) => {
                if (msg.success) {
                    $('.block9__form').hide();
                    $('.order__true').css('display', 'grid');
                } else {
                    alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
                }
            });
        }
    });

    // Новый заказ.
    $('.text__block_button').on('click', () => {
        $('.block9__form').show();
        $('.order__true').hide();
    });

    // WOW.js инициализация.

    new WOW({animateClass: 'animate__animated'}).init();

    // Маска телефона.
    const phoneInput = $('.base__input').eq(1);
    Inputmask({
        mask: "+7 (999) 999-99-99",
        showMaskOnHover: false,
        showMaskOnFocus: true,
        clearIncomplete: true
    }).mask(phoneInput);
});

let player;
let playerReady = false;

// Загружаем YouTube API
let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
let firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        videoId: 'Pbzn79TSRO0',
        playerVars: {
            autoplay: 0,
            controls: 1,
            rel: 0,
            showinfo: 0
        },
        events: {
            onReady: function (event) {
                playerReady = true;
                $(event.target.getIframe()).css({
                    borderRadius: '50px',
                    border: '10px solid #332f2f',
                    height: '100%'
                });
            }
        }
    });
}

$(document).ready(function () {
    $('.button__play button').on('click', function () {
        $('.block5__image, .button__play').fadeOut(400, function () {
            $('.block5__video').fadeIn(400, function () {
                if (playerReady && typeof player.playVideo === 'function') {
                    player.playVideo();
                }
            });
        });
    });
});