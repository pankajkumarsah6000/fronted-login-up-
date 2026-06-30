import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h2>Aapka Welcome Hai! 🎉</h2>
      <p>Aap successfully login ho chuke hain.</p>
      
      <div style={styles.imageContainer}>
        {/* Yeh ek normal random photo load karega */}
        <img 
          src="https://picsum.photos/400/300" 
          alt="Sample Nature" 
          style={styles.image}
        />
      </div>

      <button onClick={() => navigate('/login')} style={styles.button}>
        Logout
      </button>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9' },
  imageContainer: { marginTop: '20px', boxShadow: '0px 4px 10px rgba(0,0,0,0.15)', borderRadius: '8px', overflow: 'hidden' },
  image: { display: 'block', maxWidth: '100%', height: 'auto' },
  button: { padding: '10px 20px', fontSize: '16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '20px' }
};