import * as React from 'react';

export const EmailTemplate = ({ firstName }) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f4', padding: '30px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', background: '#ffffff', borderRadius: '10px', padding: '25px', boxShadow: '0 0 10px rgba(0,0,0,0.05)' }}>
        
        <h1 style={{ color: '#222', fontSize: '24px' }}>🎉 شكرًا لشرائك الكورس!</h1>
        
        <p style={{ fontSize: '16px', color: '#333' }}>
          مرحبًا <strong>{firstName}</strong>،
        </p>

        <p style={{ fontSize: '16px', color: '#333' }}>
          يسعدنا إبلاغك أنه تم تأكيد طلبك بنجاح، ويمكنك الآن الوصول إلى الكورس الخاص بك:
        </p>

        <p style={{ fontSize: '18px', fontWeight: 'bold', marginTop: '10px', color: '#000' }}>
           "Social Media Marketing"
        </p>

        <a
          href="http://localhost:3000/"
          style={{
            display: 'inline-block',
            marginTop: '20px',
            padding: '12px 24px',
            backgroundColor: '#28a745',
            color: '#ffffff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
          }}
        >
          ابدأ الكورس الآن
        </a>

        <p style={{ fontSize: '14px', color: '#777', marginTop: '30px' }}>
          إذا واجهت أي مشكلة في الوصول إلى الكورس، لا تتردد في التواصل معنا عبر البريد التالي:
        </p>

        <p style={{ fontSize: '14px', color: '#777' }}>
          support@yourwebsite.com
        </p>

        <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eee' }} />

        <p style={{ fontSize: '12px', color: '#aaa', textAlign: 'center' }}>
          © {new Date().getFullYear()} | جميع الحقوق محفوظة - ldc.com
        </p>
      </div>
    </div>
  );
};
