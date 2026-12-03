import emailjs from '@emailjs/browser';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const contactTemplateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;
const bookingTemplateId = import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const recipientEmail = 'info@lighthousewaterpark.com';

if (publicKey) {
    emailjs.init(publicKey);
}

function ensureConfig(templateId) {
    if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS is not configured. Add the required Vite environment variables.');
    }
}

export function sendContactEmail(payload) {
    ensureConfig(contactTemplateId);

    return emailjs.send(serviceId, contactTemplateId, {
        to_email: recipientEmail,
        to_name: 'Lighthouse Waterpark & Resort',
        reply_to: payload.email,
        customer_name: payload.name,
        customer_email: payload.email,
        customer_phone: payload.phone,
        preferred_contact: payload.preferredContact,
        subject: payload.subject,
        message: payload.message,
        page_url: payload.pageUrl,
    });
}

export function sendBookingEmail(payload) {
    ensureConfig(bookingTemplateId);

    return emailjs.send(serviceId, bookingTemplateId, {
        to_email: recipientEmail,
        to_name: 'Lighthouse Waterpark & Resort',
        reply_to: payload.email,
        guest_name: payload.fullName,
        guest_email: payload.email,
        guest_phone: payload.phone,
        visit_date: payload.visitDate,
        adults: payload.adults,
        children: payload.children,
        booking_type: payload.bookingType,
        destination: payload.destination,
        notes: payload.notes,
        page_url: payload.pageUrl,
    });
}