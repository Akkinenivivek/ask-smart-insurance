export const ADVISOR_CONFIG = {
  name: "A.S.K's smart lic insurance",
  fullName: 'A. SATEESH KUMAR',
  cardName: 'A. SATISH KUMAR',
  designation: 'LIC Insurance Advisor',
  experience: '23 Years Experience',
  location: 'Vijayawada',
  topHighlight: 'A.SATEESH KUMAR i am a  insurance advisor in LIC from 23 years and this is my visiting card ',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_21.52.06_c68b522f.jpeg',
  phone: '9394849674',
  formattedPhone: '+91 9394849674',
  email: 'akkineniagent@gmail.com',
  officeAddress: 'Thota Vari St, High School Road, Patamata, VIJAYAWADA - 07',
  visitingCardCroppedUrl: '/assets/aistudio/IMG-20261021-WA0056_83ccf933.jpg',
  visitingCardUprightUrl: '/assets/aistudio/IMG-20261021-WA0056_83ccf933.jpg',
  visitingCardOriginalUrl: '/assets/aistudio/IMG-20261021-WA0056_83ccf933.jpg',
  companies: [
    'Life Insurance Corporation of India (LIC)'
  ],
  whatsappUrl: (message?: string) => {
    const text = message || "Hello Sateesh Kumar garu (9394849674), I would like to get an LIC policy quote and advisory.";
    return `https://wa.me/919394849674?text=${encodeURIComponent(text)}`;
  },
  telUrl: 'tel:9394849674'
};
