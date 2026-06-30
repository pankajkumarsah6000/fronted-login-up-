import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Signup Successful! Ab login karein.");
    navigate('/login'); 
  };

  return (
    <div style={styles.container}>
      <h2>Create Account (Signup)</h2>
      <form onSubmit={handleSignup} style={styles.form}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
        <button type="submit" style={styles.button}>Sign Up</button>
      </form>
      <p>Already have an account? <span onClick={() => navigate('/login')} style={styles.link}>Login here</span></p>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9' },
  form: { display: 'flex', flexDirection: 'column', width: '300px', gap: '10px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0px 4px 6px rgba(0,0,0,0.1)' },
  input: { padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' },
  button: { padding: '10px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  link: { color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }
};