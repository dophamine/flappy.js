$(document).ready(function game() {

	function update () {
		topBarrier = nextBarrier[0].children('.top');
		botBarrier = nextBarrier[0].children('.bot');
		Bird.top = bird.position().top;
		Bird.left = bird.position().left;
		Barrier.topper.left = topBarrier.position().left;
		Barrier.botter.top = botBarrier.position().top;
		Barrier.botter.left = botBarrier.position().left;
		Barrier.topper.topH = parseInt(topBarrier.css('height'));
	}

	function sound (type) {
		var audio = new Audio(); 
		audio.src = '/assets/sounds/' + type +'.mp3'; 
		audio.autoplay = true;
		audio.volume = 0.2;
	}

	function stop (){
		$('.barrier').each(function (i,el) {
			$(el).children().clearQueue().stop();
		});
		$("#bg").addClass('stop');
		birdAnim.addClass('stop');
		clearInterval(tubeTimer);
		$("#result strong").html(points);
		$("#points").fadeOut('fast');
		$("#result").fadeIn('slow');
		$(document).off('keydown', jump);

		start = false;
	}

	function jump () {
		bird.stop(true).animate({top: '-=80'}, 200).animate({top: '+=1000'}, 1300);
		birdAnim.stop(true).animate({transform: 'rotate(-35deg'}, 200).animate({transform: 'rotate(155deg'},1300);
		sound('flap');
	}

	function rand (min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}

	function generateTubes () {
		var barrier = $('.barrier').last();
		var deltaH = rand(0,150);
		var delta = !!rand(0, 2) ? -1 : 1;
		var topH = tubeH - delta*deltaH;
		var botH = tubeH + delta*deltaH;
		
		
		nextBarrier.push(barrier);
		barrier.clone().insertAfter(barrier).children('.top').css({height: topH}).end().children('.bot').css({height: botH});
		barrier.children().animate({right: '+=1500'}, 8000, function () {
			$(this).parent().remove();
		});
	}

	function checkpoint () {
		if (Bird.left > (Barrier.topper.left + Barrier.topper.topW) && !cross) {
			points++;
			$('#points').html(points);
			cross = true;
			sound('bading');
			if (cross) {
				nextBarrier.shift();
				cross = false;
			}
		}
	}

	function collisionCheck () {
		if ((Bird.top + Bird.h) < gameElHeight) {
			if (((Bird.top + Bird.h) < Barrier.botter.top || (Bird.left + Bird.w) < Barrier.botter.left) && (Bird.top > Barrier.topper.topH || (Bird.left + Bird.w) < Barrier.topper.left)) {
				return true;
			} else {
				sound('smack');
				stop();
			}
		} else {
			sound('smack');
			stop();
		}
	}

	function updateGameState() {
		if (!start) return;

		update();
		collisionCheck();
		checkpoint();

		requestAnimationFrame(updateGameState);
	}

	var cross = false;
	var start = true;
	var points = 0;
	var gameElHeight = $('#game').height();
	var nextBarrier = [$('.barrier')];
	var tubeH = 200;
	var bird = $('#bird');
	var birdAnim = $("#bird-anim");
	var topBarrier = nextBarrier[0].children('.top');
	var botBarrier = nextBarrier[0].children('.bot');

	var Bird = {
		h : bird.height(),
		w : bird.width()
	};

	var Barrier = {
			topper : {
				topW : topBarrier.width()
			},
			botter : {
				botH : botBarrier.height(),
				botW : botBarrier.width()
			}
	};

	$(document).on('keydown', jump);

	generateTubes();
	var tubeTimer = setInterval(generateTubes, 2000);
	updateGameState();
});


