'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Import useRouter from next/router

const page = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null); // To store error messages
  const router = useRouter(); // Initialize useRouter hook

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Login successful:', data);

        // ✅ Save token to localStorage
        localStorage.setItem('token', data.token);

        // Redirect to homepage
        router.push('/');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Error during login:', err);
    }

    setEmail('');
    setPassword('');
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4 flex flex-col gap-3">
          {error && <p className="text-red-500 text-center">{error}</p>} {/* Show error if it exists */}
          <div className='flex flex-col gap-3'>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-4 border text-[15px] text-backgroundColor rounded-md focus:outline-none "
              placeholder="Enter your email"
            />
          </div>
          <div className='flex flex-col gap-3'>
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-4 text-[15px] text-backgroundColor border rounded-md focus:outline-none "
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-backgroundColor text-white py-4 rounded-md hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>
        <p className="text-sm text-center mt-4">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-backgroundColor text-[15px] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default page;
