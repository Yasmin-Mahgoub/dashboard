 const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function () {

      // remove active from all nav-links
      navLinks.forEach(item => item.classList.remove('active'));

      // add active to the clicked nav-link
      this.classList.add('active');
    });
  });
  $(document).ready(function () {
	$(".resultado").hide();
	$("#form2").ajaxForm({
		target: ".resultado",
		success: function (retorno) {
			$(".resultado").html(retorno);
			$(".resultado").show();
		}
	});
});

