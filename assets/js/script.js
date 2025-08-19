window.addEventListener('scroll', function() {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

document.getElementById('scrollToTopBtn').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Validación del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const mensaje = document.getElementById('mensaje');
    const consent = document.getElementById('consent');
    
    let isValid = true;
    
    // Validar nombre
    if (!nombre.value.trim()) {
        document.getElementById('nombreHelp').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('nombreHelp').style.display = 'none';
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        document.getElementById('emailHelp').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('emailHelp').style.display = 'none';
    }
    
    // Validar teléfono (opcional)
    if (telefono.value && !/^\+?\d{7,15}$/.test(telefono.value)) {
        document.getElementById('telefonoHelp').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('telefonoHelp').style.display = 'none';
    }
    
    // Validar mensaje
    if (!mensaje.value.trim()) {
        document.getElementById('mensajeHelp').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('mensajeHelp').style.display = 'none';
    }
    
    // Validar consentimiento
    if (!consent.checked) {
        document.getElementById('consentHelp').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('consentHelp').style.display = 'none';
    }
    
    if (isValid) {
        document.getElementById('formMessage').innerHTML = '<span style="color: #00FF99;">¡Consulta enviada correctamente! Te contactaremos pronto.</span>';
        this.reset();
    }
});

// Validación del newsletter
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailRegex.test(email.value)) {
        alert('¡Gracias por suscribirte! Recibirás las últimas novedades en smartphones.');
        email.value = '';
    } else {
        alert('Por favor ingresa un correo electrónico válido.');
    }
});

// Animación suave para los enlaces de navegación
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto parallax suave en el hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Funcionalidad para las tarjetas de marcas
document.querySelectorAll('.brand-card').forEach(card => {
    card.addEventListener('click', function() {
        const brand = this.dataset.brand;
        alert(`Explorando smartphones de ${this.querySelector('h3').textContent}. ¡Próximamente más funcionalidades!`);
    });
});

// Animación de entrada para las cards cuando aparecen en viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a todas las cards
document.querySelectorAll('.card, .brand-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Funcionalidad para botones de productos
document.querySelectorAll('.btn-card').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productName = this.closest('.card-content').querySelector('h3').textContent;
        alert(`¡Interesado en ${productName}! Contacta con nosotros para más información y disponibilidad.`);
    });
});

// <![CDATA[  <-- For SVG support
	if ('WebSocket' in window) {
		(function () {
			function refreshCSS() {
				var sheets = [].slice.call(document.getElementsByTagName("link"));
				var head = document.getElementsByTagName("head")[0];
				for (var i = 0; i < sheets.length; ++i) {
					var elem = sheets[i];
					var parent = elem.parentElement || head;
					parent.removeChild(elem);
					var rel = elem.rel;
					if (elem.href && typeof rel != "string" || rel.length == 0 || rel.toLowerCase() == "stylesheet") {
						var url = elem.href.replace(/(&|\?)_cacheOverride=\d+/, '');
						elem.href = url + (url.indexOf('?') >= 0 ? '&' : '?') + '_cacheOverride=' + (new Date().valueOf());
					}
					parent.appendChild(elem);
				}
			}
			var protocol = window.location.protocol === 'http:' ? 'ws://' : 'wss://';
			var address = protocol + window.location.host + window.location.pathname + '/ws';
			var socket = new WebSocket(address);
			socket.onmessage = function (msg) {
				if (msg.data == 'reload') window.location.reload();
				else if (msg.data == 'refreshcss') refreshCSS();
			};
			if (sessionStorage && !sessionStorage.getItem('IsThisFirstTime_Log_From_LiveServer')) {
				console.log('Live reload enabled.');
				sessionStorage.setItem('IsThisFirstTime_Log_From_LiveServer', true);
			}
		})();
	}
	else {
		console.error('Upgrade your browser. This Browser is NOT supported WebSocket for Live-Reloading.');
	}
