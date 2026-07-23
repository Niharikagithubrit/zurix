// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const shortenBtn = document.getElementById('shortenBtn');
    const shortenModal = document.getElementById('shortenModal');
    const modalClose = document.querySelector('.modal-close');
    const cancelShorten = document.getElementById('cancelShorten');
    const shortenForm = document.getElementById('shortenForm');
    const modalShortenForm = document.getElementById('modalShortenForm');

    // Open shorten modal
    if (shortenBtn && shortenModal) {
        shortenBtn.addEventListener('click', () => {
            shortenModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close modal
    function closeModal() {
        if (shortenModal) {
            shortenModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (cancelShorten) {
        cancelShorten.addEventListener('click', closeModal);
    }

    if (shortenModal) {
        shortenModal.addEventListener('click', (e) => {
            if (e.target === shortenModal) {
                closeModal();
            }
        });
    }

    // Handle form submissions
    if (shortenForm) {
        shortenForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const longUrl = document.getElementById('longUrl').value;
            const customSlug = document.getElementById('customSlug').value;
            
            // Simulate link creation
            console.log('Creating link:', { longUrl, customSlug });
            alert('Link created successfully! (This is a demo)');
            shortenForm.reset();
        });
    }

    if (modalShortenForm) {
        modalShortenForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const longUrl = document.getElementById('modalLongUrl').value;
            const customSlug = document.getElementById('modalCustomSlug').value;
            
            // Simulate link creation
            console.log('Creating link:', { longUrl, customSlug });
            alert('Link created successfully! (This is a demo)');
            closeModal();
            modalShortenForm.reset();
        });
    }

    // Copy link functionality
    document.querySelectorAll('.copy-link-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const link = btn.getAttribute('data-link');
            navigator.clipboard.writeText(`https://${link}`).then(() => {
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
                setTimeout(() => {
                    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
                }, 2000);
            });
        });
    });

    // Table sorting
    document.querySelectorAll('.table th.sortable').forEach(header => {
        header.addEventListener('click', () => {
            const table = header.closest('table');
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            const columnIndex = Array.from(header.parentElement.children).indexOf(header);
            const isAscending = header.classList.contains('asc');
            
            // Remove all sort classes
            table.querySelectorAll('th').forEach(th => {
                th.classList.remove('asc', 'desc');
            });
            
            // Sort rows
            rows.sort((a, b) => {
                const aText = a.children[columnIndex].textContent.trim();
                const bText = b.children[columnIndex].textContent.trim();
                return isAscending 
                    ? bText.localeCompare(aText)
                    : aText.localeCompare(bText);
            });
            
            // Reorder rows
            rows.forEach(row => tbody.appendChild(row));
            
            // Add sort class
            header.classList.add(isAscending ? 'desc' : 'asc');
        });
    });
});





/************ sidebar responsive *****************/
const mobileMenu = document.querySelector('.mobile_menu');
const sidebar = document.querySelector('.sidebar');
const closeBtn = document.querySelector('.jam-close');
const pageTitle = document.querySelector('.page-title');
        
// by default active
mobileMenu.classList.add('active');
pageTitle.classList.add('active');
        
// toggle sidebar
mobileMenu.addEventListener('click', () => {
sidebar.classList.toggle('open');
mobileMenu.classList.remove('active');
pageTitle.classList.remove('active');
});
        
// close from close icon
if (closeBtn) {
closeBtn.addEventListener('click', () => {
sidebar.classList.remove('open');
mobileMenu.classList.toggle('active');
pageTitle.classList.toggle('active');
});
}            
