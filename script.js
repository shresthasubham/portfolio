document.addEventListener('DOMContentLoaded', () => {
    // Email Me buttons (both in navbar and profile section)
    const emailMeNav = document.getElementById('emailMeNav');
    const emailMeProfile = document.getElementById('emailMeProfile');

    // Debugging: Check if buttons are found
    if (!emailMeNav) {
        console.error('Email Me button in navbar (emailMeNav) not found!');
    }
    if (!emailMeProfile) {
        console.error('Email Me button in profile (emailMeProfile) not found!');
    }

    // Function to open Gmail compose window
    const openGmailCompose = () => {
        try {
            const email = '077bct082.subham@pcampus.edu.np';
            const subject = 'Message for Subham Shrestha';
            const body = 'Hello Subham,\n\nI would like to connect with you regarding a potential opportunity or inquiry.\n\nBest regards,\n[Your Name]';
            const gmailUrl = `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            console.log('Opening Gmail compose URL:', gmailUrl); // Debugging
            window.open(gmailUrl, '_blank');
        } catch (error) {
            console.error('Error opening Gmail compose window:', error);
            alert('Failed to open Gmail. Please try again or contact me directly at 077bct082.subham@pcampus.edu.np.');
        }
    };

    // Bind event listeners for Email Me buttons
    if (emailMeNav) {
        emailMeNav.addEventListener('click', (e) => {
            console.log('Email Me (Nav) button clicked'); // Debugging
            openGmailCompose();
        });
    }
    if (emailMeProfile) {
        emailMeProfile.addEventListener('click', (e) => {
            console.log('Email Me (Profile) button clicked'); // Debugging
            openGmailCompose();
        });
    }

    // Copy Email button
    const copyEmailBtn = document.getElementById('copyEmail');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            console.log('Copy Email button clicked'); // Debugging
            const email = '077bct082.subham@pcampus.edu.np';
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(email).then(() => {
                    alert('Email copied to clipboard!');
                }).catch((err) => {
                    console.error('Failed to copy email via clipboard API:', err);
                    fallbackCopyToClipboard(email);
                });
            } else {
                console.warn('Clipboard API not available or not in secure context. Using fallback.');
                fallbackCopyToClipboard(email);
            }
        });
    } else {
        console.error('Copy Email button (copyEmail) not found!');
    }

    // Fallback function for copying to clipboard
    function fallbackCopyToClipboard(text) {
        const tempInput = document.createElement('input');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand('copy');
            alert('Email copied to clipboard!');
        } catch (err) {
            console.error('Fallback copy failed:', err);
            alert('Failed to copy email. Please copy manually: ' + text);
        }
        document.body.removeChild(tempInput);
    }
});