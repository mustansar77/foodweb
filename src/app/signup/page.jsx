'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const page = () => {
  const router = useRouter()

  const registerApi = "http://localhost:5000/api/users/register"
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await fetch(`${registerApi}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('Signup successful! You can now login.');
        setName('');
        setEmail('');
        setPassword('');
        router.push("/login")
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      setError('Server error. Please try again later.');
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

        {message && <div className="text-green-600 text-center mb-4">{message}</div>}
        {error && <div className="text-red-600 text-center mb-4">{error}</div>}

        <form onSubmit={handleSignup} className="space-y-4 flex flex-col gap-3">
          <div className="flex flex-col gap-3">
            <label className="block mb-1 font-semibold">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-4 border text-[15px] text-backgroundColor rounded-md focus:outline-none"
              placeholder="Enter your name"
            />
          </div>
          <div className="flex flex-col gap-3">
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-4 border text-[15px] text-backgroundColor rounded-md focus:outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div className="flex flex-col gap-3">
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-4 border text-[15px] text-backgroundColor rounded-md focus:outline-none"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-backgroundColor text-white py-4 rounded-md hover:bg-green-600 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-backgroundColor text-[15px] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default page;
