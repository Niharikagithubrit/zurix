// Branding Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const primaryColor = document.getElementById('primaryColor');
    const secondaryColor = document.getElementById('secondaryColor');
    const previewCard = document.querySelector('.preview-card');
    
    // Update preview colors
    function updatePreview() {
        if (primaryColor && previewCard) {
            const previewHeader = previewCard.querySelector('.preview-header');
            if (previewHeader) {
                previewHeader.style.background = primaryColor.value;
            }
        }
    }
    
    if (primaryColor) {
        primaryColor.addEventListener('input', () => {
            const hexInput = primaryColor.nextElementSibling;
            if (hexInput) {
                hexInput.value = primaryColor.value;
            }
            updatePreview();
        });
    }
    
    if (secondaryColor) {
        secondaryColor.addEventListener('input', () => {
            const hexInput = secondaryColor.nextElementSibling;
            if (hexInput) {
                hexInput.value = secondaryColor.value;
            }
        });
    }
    
    // Copy DNS settings
    const copyDnsBtn = document.querySelector('.btn-ghost');
    if (copyDnsBtn) {
        copyDnsBtn.addEventListener('click', () => {
            const dnsText = `Type: CNAME\nName: links\nValue: linkshort.io`;
            navigator.clipboard.writeText(dnsText).then(() => {
                copyDnsBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyDnsBtn.textContent = 'Copy DNS Settings';
                }, 2000);
            });
        });
    }
});

