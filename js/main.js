const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '×' : '☰';
    });
    document.querySelectorAll('.navlinks a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('contactForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const subject = encodeURIComponent('Consulta desde la página web - ' + data.get('name'));
      const body = encodeURIComponent(
        'Nombre: ' + data.get('name') + '\n' +
        'Teléfono: ' + data.get('phone') + '\n' +
        'Correo: ' + data.get('email') + '\n' +
        'Servicio: ' + (data.get('service') || 'No especificado') + '\n\n' +
        'Mensaje:\n' + (data.get('message') || 'Sin mensaje')
      );
      window.location.href = 'mailto:rcontreras@estudiocontable.com.pe?subject=' + subject + '&body=' + body;
    });
