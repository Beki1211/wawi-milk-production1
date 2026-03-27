// Order form submission handler
document.addEventListener('DOMContentLoaded', function () {
    const orderForm = document.getElementById('order-form');

    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name     = document.getElementById('order-name').value;
            const email    = document.getElementById('order-email').value;
            const product  = document.getElementById('order-product').value;
            const quantity = document.getElementById('order-quantity').value;
            const address  = document.getElementById('order-address').value;
            const lang     = localStorage.getItem('language') || 'en';

            let subject, body;

            if (lang === 'am') {
                subject = 'አዲስ ትዕዛዝ ከ ' + name;
                body    = 'ሰላም ዋዊ ወተት ምርት፣\n\n'
                        + 'አዲስ ትዕዛዝ መጠየቅ እፈልጋለሁ፡\n\n'
                        + '--- የትዕዛዝ ዝርዝሮች ---\n'
                        + 'ሙሉ ስም: '        + name     + '\n'
                        + 'ኢሜይል: '         + email    + '\n'
                        + 'ምርት: '           + product  + '\n'
                        + 'ብዛት: '           + quantity + '\n'
                        + 'የማድረሻ አድራሻ: '  + address  + '\n\n'
                        + 'እባክዎን ይህንን ትዕዛዝ ያረጋግጡ።\n\n'
                        + 'አመሰግናለሁ፣\n'    + name;
            } else {
                subject = 'New Order from ' + name;
                body    = 'Hello Wawi Milk Production,\n\n'
                        + 'I would like to place a new order:\n\n'
                        + '--- Order Details ---\n'
                        + 'Full Name: '       + name     + '\n'
                        + 'Email: '           + email    + '\n'
                        + 'Product: '         + product  + '\n'
                        + 'Quantity: '        + quantity + '\n'
                        + 'Shipping Address: '+ address  + '\n\n'
                        + 'Please confirm this order.\n\n'
                        + 'Thank you,\n'      + name;
            }

            // Open Gmail compose window
            const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
                + '&to=embetwawi@gmail.com'
                + '&su=' + encodeURIComponent(subject)
                + '&body=' + encodeURIComponent(body);

            window.open(gmailUrl, '_blank');

            // Show success banner
            const main = document.querySelector('main');
            const existing = document.querySelector('.success-message');
            if (existing) existing.remove();

            const msg = document.createElement('div');
            msg.className = 'success-message';
            msg.textContent = lang === 'am'
                ? '✓ ጂሜልን በመክፈት ላይ... እባክዎን ትዕዛዙን ለማጠናቀቅ ኢሜሉን ይላኩ።'
                : '✓ Opening Gmail... Please send the email to complete your order.';
            main.insertBefore(msg, main.firstChild);
            window.scrollTo({ top: 0, behavior: 'smooth' });

            setTimeout(function () {
                msg.style.opacity = '0';
                setTimeout(function () { msg.remove(); }, 300);
            }, 8000);

            setTimeout(function () { orderForm.reset(); }, 1000);
        });
    }
});
