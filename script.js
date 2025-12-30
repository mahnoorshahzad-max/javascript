const openModalBtn = document.getElementById('openModalBtn');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModalBtn');

// Open modal
openModalBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Close modal
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside modal content
window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.style.display = 'none';
    }
});

// Optional: handle form submit
const modalForm = document.getElementById('modalForm');
modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    modal.style.display = 'none';
    modalForm.reset();
});
