import styles from './FloatingWhatsApp.module.css';

const WA_URL =
  'https://api.whatsapp.com/send/?phone=919742314395&text=Hi+Know+Connection%2C+I+would+like+to+know+more+about+your+services.&type=phone_number&app_absent=0';

export default function FloatingWhatsApp() {
  return (
    <a href={WA_URL} target="_blank" rel="noopener noreferrer"
       className={styles.btn} aria-label="Chat with us on WhatsApp">
      <div className={styles.circle}>
        {/* Official WhatsApp icon — single clean path */}
        <svg className={styles.icon} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path fill="#fff" d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7C17.1 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6-.8-8.6-2.3l-.6-.4-6.1 1.6 1.6-5.9-.4-.6C8.8 30.1 8 27.1 8 24 8 15.2 15.2 8 24 8s16 7.2 16 16-7.2 16-16 16zm8.8-11.8c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.5-1.2 1.5-1.4 1.8-.3.3-.5.3-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.8-2.6-3.2-.3-.5 0-.7.2-1l.7-.8c.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8-.1-.2-1-2.5-1.4-3.4-.4-.9-.8-.8-1-.8h-.9c-.3 0-.8.1-1.2.6C17 18 16 19 16 21.1c0 2.2 1.6 4.3 1.8 4.6.2.3 3.1 4.8 7.6 6.7 1.1.5 1.9.7 2.6.9 1.1.3 2.1.3 2.9.2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.1-.2-.4-.3-.9-.5z"/>
        </svg>
      </div>
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
