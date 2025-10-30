document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('dialog-modal');
  const closeBtn = document.getElementById('close-dialog');

  // Parse services JSON from the embedded script
  const servicesData = JSON.parse(document.getElementById('services-data').textContent);

  // Open modal on button click
  document.querySelectorAll('[data-dialog-id]').forEach(button => {
    button.addEventListener('click', () => {
      const serviceId = button.getAttribute('data-dialog-id');
      const service = servicesData.find(s => s.id === serviceId);

      if (service && service.dialog) {
        document.getElementById('dialog-title').textContent = service.dialog.title;
        document.getElementById('dialog-description').textContent = service.dialog.description;
        document.getElementById('dialog-dial').textContent = service.dialog.dial || '';
        document.getElementById('dialog-dial2').textContent = service.dialog.dial2 || '';
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    });
  });

  // Close modal
  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });

  // Close on background click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  });
});